import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { cleanupLearner, finishLesson, finishRecall, learn, solve, solveHalveIt, userId } from "./learner";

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
const SLIP_PX = 9;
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

const SPARE = "Another question on an idea you missed.";
const saved = async (id: string, table: "attempts" | "practice_answers") =>
  (await learn().from(table).select("score, exercises!inner(slug)").eq("user_id", id).order("created_at").throwOnError()).data!
    .map((a) => `${(a.exercises as unknown as { slug: string }).slug}=${Number(a.score)}`);
const answerRight = async (page: Page) => {
  await solve(page);
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
};
const miss = async (page: Page) => {
  await page.getByRole("button", { name: "I don't know yet" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
};

test("a loose order says so, shows a wrong answer one right order close to it", async ({ page }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    for (let done = 0; done < 2; done++) {
      await toTask(page);
      await answerRight(page);
    }
    await toTask(page);
    await expect(page.getByText("More than one order can be right.")).toBeVisible();
    const rows = page.getByRole("list", { name: "Your order" }).getByRole("listitem");
    const dealt = await rows.allInnerTexts();
    const top = (await rows.first().boundingBox())!;
    for (const slip of [SLIP_PX, top.height / 2 + 2]) {
      await page.mouse.move(top.x + top.width / 2, top.y + top.height / 2);
      await page.mouse.down();
      await page.mouse.move(top.x + top.width / 2, top.y + top.height / 2 + slip, { steps: 3 });
      await page.mouse.up();
      expect(await rows.allInnerTexts()).toEqual(dealt);
    }
    await solve(page);
    await page.getByRole("button", { name: "Move up: Add both to get 10", exact: true }).click();
    await page.getByRole("button", { name: "Check", exact: true }).click();
    const order = page.getByRole("list", { name: "One right order" });
    await expect(order.getByRole("listitem")).toContainText(["Add 3 and 4 to get 7", "Add 1 and 2 to get 3", "Add both to get 10"]);
    await expect(order.getByLabel("Right", { exact: true })).toHaveCount(1);
    expect((await saved(cyd, "attempts")).at(-1)).toMatch(/^sums--c3=0/);
  } finally {
    await cleanupLearner(cyd);
  }
});

test("a missed task brings a different question on the idea before the lesson ends, and goes on until it is right", async ({ page }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    for (const right of [true, true, false, true]) {
      await toTask(page);
      await (right ? answerRight(page) : miss(page));
    }
    await expect(page.getByText(SPARE)).toBeVisible();
    await expect(page.getByText("Which of these is a series?")).toBeVisible();
    await miss(page);
    await expect(page.getByText(SPARE)).toBeVisible();
    await expect(page.getByText("What is 2 + 4 + 6?")).toBeVisible();
    await miss(page);
    await expect(page.getByText("Once more. You have seen this one before. You can also leave and come back to it later.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Today you learned" })).toHaveCount(0);
    await finishLesson(page);
    await expect(page.getByRole("region", { name: "Today you learned" }).getByRole("listitem")).toHaveCount(2);
    expect(await saved(cyd, "attempts")).toEqual(["sums--c1=1", "sums--c2=1", "sums--c3=0", "sums--c4=1", "sums--c3=1"]);
    expect(await saved(cyd, "practice_answers")).toEqual(["sums--q1=0", "sums--n1=0"]);
  } finally {
    await cleanupLearner(cyd);
  }
});

test("a missed task still comes back after the learner leaves the lesson and returns", async ({ page }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");
    await toTask(page);
    await miss(page);
    await toTask(page);
    await answerRight(page);
    await expect(page.getByText("Page 4 of 6")).toBeVisible();
    await expect.poll(async () => (await learn().from("lesson_progress").select("section_reached").eq("user_id", cyd).single().throwOnError()).data!.section_reached).toBe("adding");
    await page.goto("/pathways");
    await page.goto("/lesson/sums");
    for (let task = 0; task < 2; task++) {
      await toTask(page);
      await answerRight(page);
    }
    await expect(page.getByText("1 missed question left")).toBeVisible();
    await expect(page.getByText("Once more. You have seen this one before.")).toBeVisible();
    await answerRight(page);
    await expect(page.getByRole("heading", { name: "Today you learned" })).toBeVisible();
  } finally {
    await cleanupLearner(cyd);
  }
});

async function expireSession(page: Page) {
  const PART_LENGTH = 3000;
  const context = page.context();
  const parts = (await context.cookies()).filter((c) => c.name.includes("auth-token")).toSorted((a, b) => (a.name < b.name ? -1 : 1));
  const session = JSON.parse(Buffer.from(parts.map((c) => c.value).join("").replace("base64-", ""), "base64url").toString());
  const expired = `base64-${Buffer.from(JSON.stringify({ ...session, expires_at: 1 })).toString("base64url")}`;
  await context.clearCookies({ name: /auth-token/ });
  const name = parts[0].name.replace(/\.\d+$/, "");
  const { domain, path } = parts[0];
  await context.addCookies(Array.from({ length: Math.ceil(expired.length / PART_LENGTH) }, (_, i) => ({ name: `${name}.${i}`, value: expired.slice(i * PART_LENGTH, (i + 1) * PART_LENGTH), domain, path })));
}

test("a lesson keeps its screens when the session renews and the learner's level has changed", async ({ page }) => {
  const cyd = await userId("cyd");
  await cleanupLearner(cyd);
  const worked = (await learn().from("pathways").select("id").eq("slug", "worked-examples").single().throwOnError()).data!;
  await learn().from("enrollments").insert({ user_id: cyd, pathway_id: worked.id }).throwOnError();
  try {
    await signIn(page, "cyd");
    await page.goto("/lesson/halve-it");
    await toTask(page);
    await miss(page);
    await toTask(page);
    await expect(page.getByText("Does the step halve what is left?")).toBeVisible();
    await expireSession(page);
    await page.getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByText("Only the middle cuts away half at once.")).toBeVisible();
    await page.waitForLoadState("networkidle");
    await expect(page.getByText("Does the step halve what is left?")).toBeVisible();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await finishLesson(page, undefined, solveHalveIt);
    expect((await saved(cyd, "attempts")).filter((a) => a.endsWith("=1")).length).toBe(4);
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
    await expect(page.getByText("Page 4 of 6")).toBeVisible();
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
