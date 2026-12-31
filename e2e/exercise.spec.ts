import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { cleanupLearner, finishLesson, finishRecall, learn, solve, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}
const enrol = async (uid: string) => {
  const pw = (await learn().from("pathways").select("id").eq("slug", "series-basics").single().throwOnError()).data!;
  await learn().from("enrollments").upsert({ user_id: uid, pathway_id: pw.id }).throwOnError();
};
const attempts = async (uid: string) =>
  (await learn().from("attempts").select("status, answer, score").eq("user_id", uid).throwOnError()).data!;
const axe = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(violations).toEqual([]);
  }
};
async function toTask(page: Page) {
  const go = page.getByRole("button", { name: "Continue", exact: true });
  const check = page.getByRole("button", { name: "Check", exact: true });
  for (;;) {
    await expect(go.or(check)).toBeVisible();
    if (await check.count()) return;
    await go.click();
  }
}
async function drag(page: Page, from: Locator, to: Locator) {
  const a = (await from.boundingBox())!;
  const b = (await to.boundingBox())!;
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
  await page.mouse.up();
}

test("the lesson goes one screen at a time, tasks can be dragged, and the checkpoint completes it", async ({ page }) => {
  test.setTimeout(120_000);
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await page.setViewportSize({ width: 1280, height: 900 });
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    const check = page.getByRole("button", { name: "Check", exact: true });
    await expect(page.getByRole("heading", { name: "What is a sequence", level: 2 })).toBeVisible();
    await expect(page).toHaveTitle("Sums · Polymathers");
    await expect(check).toHaveCount(0);
    await axe(page);
    await toTask(page);
    await expect(page.getByRole("textbox")).toHaveCount(0);
    await expect(check).toBeDisabled();

    const dragOneWrongPiece = async () => {
      await drag(page, page.getByRole("button", { name: "sum", exact: true }), page.getByRole("button", { name: /^Gap 1/ }));
      await drag(page, page.getByRole("button", { name: "order", exact: true }), page.getByRole("button", { name: /^Gap 2/ }));
    };
    await dragOneWrongPiece();
    await axe(page);
    await check.click();
    await expect(page.getByLabel("Not right")).toHaveCount(1);
    await expect(page.getByText("An ordered list of numbers.")).toBeVisible();
    await axe(page);
    expect(await attempts(cyd)).toMatchObject([{ status: "graded", score: 0.5 }]);

    await page.reload();
    await finishLesson(page);
    await expect(page.getByRole("heading", { name: "Today you learned" })).toBeVisible();
    await axe(page);
    await page.getByRole("button", { name: "Start the checkpoint" }).click();
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Next: Averages" })).toBeVisible();
    await expect(page).toHaveTitle("Sums, checkpoint · Polymathers");
    await axe(page);
    await page.goto("/pathways/series-basics");
    await expect(page.getByText("1 of 2 lessons", { exact: true })).toBeVisible();
    await expect(page).toHaveTitle("Series Basics · Polymathers");
  } finally {
    await cleanupLearner(cyd);
  }
});

test("on a phone nothing scrolls sideways, and a failed send keeps the answer", async ({ page }) => {
  test.setTimeout(90_000);
  const dee = await userId("dee");
  await cleanupLearner(dee);
  await enrol(dee);
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page, "dee");
    await page.goto("/lesson/sums");
    const check = page.getByRole("button", { name: "Check", exact: true });
    await toTask(page);
    await solve(page);
    await page.route("**/lesson/sums", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
    await check.click();
    await expect(page.getByText(/^Not sent/)).toBeVisible();
    expect(await attempts(dee)).toEqual([]);
    await page.unroute("**/lesson/sums");
    await check.click();
    await expect(page.getByLabel("Right", { exact: true })).toHaveCount(2);
    await finishLesson(page, async () => {
      const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
      expect(sw).toBeLessThanOrEqual(cw);
    });
  } finally {
    await cleanupLearner(dee);
  }
});

test("a missed task comes back before the lesson ends, and the recap says what was learned", async ({ page }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    await toTask(page);
    await page.getByRole("button", { name: "I don't know yet" }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    let back = 0;
    await finishLesson(page, async () => {
      back += await page.getByText("Once more. You missed this one earlier.").count();
    });
    expect(back).toBe(1);
    await expect(page.getByRole("region", { name: "Today you learned" }).getByRole("listitem")).toHaveCount(2);
  } finally {
    await cleanupLearner(cyd);
  }
});

test("a resumed lesson goes on at its idea and sums up only this visit", async ({ page }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    for (let task = 0; task < 2; task++) {
      await toTask(page);
      await solve(page);
      await page.getByRole("button", { name: "Check", exact: true }).click();
      await page.getByRole("button", { name: "Continue", exact: true }).click();
    }
    await expect(page.getByRole("heading", { name: "Adding terms", level: 2 })).toBeVisible();
    await expect.poll(async () => (await learn().from("lesson_progress").select("section_reached").eq("user_id", cyd).single().throwOnError()).data!.section_reached).toBe("adding");
    await page.reload();
    await expect(page.getByText("Idea 2 of 2")).toBeVisible();
    await finishLesson(page);
    await expect(page.getByRole("region", { name: "Today you learned" }).getByRole("listitem")).toHaveCount(1);
  } finally {
    await cleanupLearner(cyd);
  }
});

test("the next question comes with the result: no second wait, no double tap, and Back or another tab stays in step", async ({ page, context }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  const skip = (p: Page) => p.getByRole("button", { name: "I don't know yet" });
  const next = (p: Page) => p.getByRole("button", { name: "Next question" });
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    await finishLesson(page);
    const before = (await attempts(cyd)).length;
    await page.getByRole("button", { name: "Start the checkpoint" }).click();
    await expect(page.getByText(/Question 1 of about \d+/)).toBeVisible();
    const other = await context.newPage();
    await other.goto("/lesson/sums/recall");
    await expect(other.getByText("Question 1")).toBeVisible();

    await skip(page).click();
    await expect(next(page)).toBeVisible();
    await context.setOffline(true);
    const box = (await next(page).boundingBox())!;
    await page.mouse.dblclick(box.x + 40, box.y + box.height / 2);
    await expect(page.getByText("Question 2")).toBeVisible();
    await context.setOffline(false);
    await expect(skip(page)).toBeVisible();
    await expect(page.getByRole("alert").filter({ hasText: "Not sent" })).toHaveCount(0);
    expect(await attempts(cyd)).toHaveLength(before + 1);
    const second = await page.locator("form").innerText();

    await page.getByRole("link", { name: /^Leave/ }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    await page.goBack();
    await expect(page.getByText("Question 2")).toBeVisible();
    expect(await page.locator("form").innerText()).toBe(second);

    await skip(other).click();
    await expect(other.getByText("Question 2")).toBeVisible();
    expect(await other.locator("form").innerText()).toBe(second);
    await skip(other).click();
    await expect(other.getByRole("button", { name: "See your result" })).toBeVisible();
    await skip(page).click();
    await expect(page.getByRole("heading", { name: "Practise a little first", level: 1 })).toBeVisible();
    expect(await attempts(cyd)).toHaveLength(before + 2);
  } finally {
    await context.setOffline(false);
    await cleanupLearner(cyd);
  }
});
