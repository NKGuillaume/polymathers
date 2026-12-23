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
  const cyd = await userId("cyd"); // its own learner: pathways.spec resets ada, lesson.spec resets bea
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await page.setViewportSize({ width: 1280, height: 900 });
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    await expect(page.getByRole("heading", { name: "What is a sequence", level: 2 })).toBeVisible();
    await expect(page.getByRole("textbox")).toHaveCount(0); // no essay boxes
    const go = page.getByRole("button", { name: "Continue", exact: true });
    const check = page.getByRole("button", { name: "Check", exact: true });
    while (!(await check.count())) await go.click();

    await expect(check).toBeDisabled(); // an unfinished task cannot be sent

    // gaps, filled by dragging: one wrong, so it is not right and the correct word is shown
    await drag(page, page.getByRole("button", { name: "sum", exact: true }), page.getByRole("button", { name: /^Gap 1/ }));
    await drag(page, page.getByRole("button", { name: "order", exact: true }), page.getByRole("button", { name: /^Gap 2/ }));
    await axe(page);
    await check.click();
    await expect(page.getByLabel("Not right")).toHaveCount(1);
    await expect(page.getByText("An ordered list of numbers.")).toBeVisible();
    await axe(page);
    expect(await attempts(cyd)).toMatchObject([{ status: "graded", score: 0.5 }]);

    // reloading opens the lesson at the idea the learner had reached, not at the start of the course
    await page.reload();
    await finishLesson(page);
    await expect(page.getByRole("heading", { name: "Today you learned" })).toBeVisible();
    await axe(page);
    await page.getByRole("button", { name: "Start the checkpoint" }).click();
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Next: Averages" })).toBeVisible();
    await axe(page);
    await page.goto("/pathways/series-basics");
    await expect(page.getByText("1 of 2 lessons", { exact: true })).toBeVisible();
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
    const go = page.getByRole("button", { name: "Continue", exact: true });
    const check = page.getByRole("button", { name: "Check", exact: true });
    while (!(await check.count())) await go.click();
    await solve(page);
    await page.route("**/lesson/sums", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
    await check.click();
    await expect(page.getByText(/^Not sent/)).toBeVisible();
    expect(await attempts(dee)).toEqual([]);
    await page.unroute("**/lesson/sums");
    await check.click(); // the answer is still there
    await expect(page.getByLabel("Right", { exact: true })).toHaveCount(2);
    await finishLesson(page, async () => {
      const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
      expect(sw).toBeLessThanOrEqual(cw);
    });
  } finally {
    await cleanupLearner(dee);
  }
});
