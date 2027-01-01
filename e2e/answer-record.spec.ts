import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, finishLesson, learn, solve, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}
const enrol = async (learner: string) => {
  const pathway = (await learn().from("pathways").select("id").eq("slug", "series-basics").single().throwOnError()).data!;
  await learn().from("enrollments").upsert({ user_id: learner, pathway_id: pathway.id }).throwOnError();
};
const saved = async (table: "attempts" | "practice_answers", learner: string) =>
  (await learn().from(table).select("exercise_id, answer_id, round, milliseconds").eq("user_id", learner).order("created_at").throwOnError()).data!;
const loseNextAnswerReply = (page: Page, path: string) =>
  page.route(path, async (route) => {
    const isAnswer = route.request().method() === "POST" && route.request().postData()?.includes("answerId");
    if (!isAnswer) return route.fallback();
    await route.fetch();
    await route.abort("connectionreset");
    await page.unroute(path);
  });
const check = (page: Page) => page.getByRole("button", { name: "Check", exact: true });
const NOT_SENT = /Not sent\. Check your connection/;

test("a missed lesson task is saved as round 1, and its repeat as round 2 with a time of its own", async ({ page }) => {
  const rae = await userId("rae");
  await cleanupLearner(rae);
  await enrol(rae);
  try {
    await signIn(page, "rae");
    await page.goto("/lesson/sums");
    const go = page.getByRole("button", { name: "Continue", exact: true });
    while (!(await check(page).count())) {
      await go.click();
      await expect(go.or(check(page))).toBeVisible();
    }
    await page.getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByRole("heading", { name: "Here is how it works" })).toBeVisible();
    await go.click();
    await finishLesson(page);

    const answers = await saved("attempts", rae);
    const missed = answers.filter((a) => a.exercise_id === answers[0].exercise_id);
    expect(missed.map((a) => a.round)).toEqual([1, 2]);
    expect(answers.filter((a) => a.exercise_id !== answers[0].exercise_id).every((a) => a.round === 1)).toBe(true);
    expect(new Set(answers.map((a) => a.answer_id)).size).toBe(answers.length);
    for (const { milliseconds } of answers) expect(milliseconds).toBeGreaterThan(0);
  } finally {
    await cleanupLearner(rae);
  }
});

test("a checkpoint answer whose reply is lost can be sent again: same verdict, saved once, the last one too", async ({ page }) => {
  test.setTimeout(120_000);
  const rae = await userId("rae");
  await cleanupLearner(rae);
  await enrol(rae);
  try {
    await signIn(page, "rae");
    await page.goto("/lesson/sums");
    await finishLesson(page);
    await learn().from("attempts").delete().eq("user_id", rae).throwOnError();
    await page.getByRole("button", { name: "Start the checkpoint" }).click();

    const onward = page.getByRole("button", { name: /^(Next question|See your result)$/ });
    let answered = 0;
    for (let last = false; !last; ) {
      await expect(page.getByText(`Question ${answered + 1}`)).toBeVisible();
      if (await page.getByRole("radio").count()) await page.getByRole("radio", { name: /1 \+ 2 \+ 3/ }).check({ force: true });
      else await page.getByRole("textbox").fill((await page.getByRole("textbox").evaluate((e) => e.tagName)) === "TEXTAREA" ? "The sum of the terms" : "12");
      await loseNextAnswerReply(page, "**/recall");
      await check(page).click();
      await expect(page.getByText(NOT_SENT)).toBeVisible();
      answered++;
      expect(await saved("attempts", rae)).toHaveLength(answered);
      await check(page).click();
      await expect(onward).toBeVisible();
      expect(await saved("attempts", rae)).toHaveLength(answered);
      last = (await onward.innerText()) === "See your result";
      await onward.click();
    }
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();
    expect(answered).toBeGreaterThan(1);
  } finally {
    await cleanupLearner(rae);
  }
});

test("a practice answer sent again after a lost reply is saved once", async ({ page }) => {
  const rae = await userId("rae");
  await cleanupLearner(rae);
  try {
    const lesson = (await learn().from("lessons").select("id").eq("slug", "sums").single().throwOnError()).data!;
    await learn().from("lesson_progress").insert({ user_id: rae, lesson_id: lesson.id, section_reached: "sequence" }).throwOnError();
    await signIn(page, "rae");
    await page.goto("/practice");
    const card = page.getByRole("feed").getByRole("article").first();
    await solve(card);
    await loseNextAnswerReply(page, "**/practice");
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await expect(card.getByText(NOT_SENT)).toBeVisible();
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await expect(page.getByText("1 answered, 1 right")).toBeVisible();
    const answers = await saved("practice_answers", rae);
    expect(answers).toHaveLength(1);
    expect(answers[0]).toMatchObject({ round: 1, answer_id: expect.any(String) });
    expect(answers[0].milliseconds).toBeGreaterThan(0);
  } finally {
    await cleanupLearner(rae);
  }
});

test("in a lesson, a lost reply followed by another answer is a second try, and signing out loses nothing", async ({ page, context }) => {
  const rae = await userId("rae");
  await cleanupLearner(rae);
  await enrol(rae);
  try {
    await signIn(page, "rae");
    await page.goto("/lesson/sums");
    const go = page.getByRole("button", { name: "Continue", exact: true });
    while (!(await check(page).count())) {
      await go.click();
      await expect(go.or(check(page))).toBeVisible();
    }
    await solve(page);
    const signedIn = await context.cookies();
    await context.clearCookies();
    await check(page).click();
    await expect(page.getByText(/signed out, so this/)).toBeVisible();
    expect(await saved("attempts", rae)).toEqual([]);
    await context.addCookies(signedIn);

    await loseNextAnswerReply(page, "**/lesson/sums");
    await check(page).click();
    await expect(page.getByText(NOT_SENT)).toBeVisible();
    await page.getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByRole("heading", { name: "Here is how it works" })).toBeVisible();
    expect((await saved("attempts", rae)).map((a) => a.round)).toEqual([1, 2]);
  } finally {
    await cleanupLearner(rae);
  }
});

for (const missing of ["IntersectionObserver", "randomUUID"])
  test(`a browser without ${missing} can still answer, and a resent answer is saved once`, async ({ page }) => {
    const rae = await userId("rae");
    await cleanupLearner(rae);
    await enrol(rae);
    try {
      await signIn(page, "rae");
      await page.addInitScript((name) => {
        delete (window as unknown as Record<string, unknown>)[name];
        delete (Crypto.prototype as unknown as Record<string, unknown>)[name];
      }, missing);
      await page.goto("/lesson/sums");
      const go = page.getByRole("button", { name: "Continue", exact: true });
      while (!(await check(page).count())) {
        await go.click();
        await expect(go.or(check(page))).toBeVisible();
      }
      const skip = page.getByRole("button", { name: "I don't know yet" });
      await loseNextAnswerReply(page, "**/lesson/sums");
      await skip.click();
      await expect(page.getByText(NOT_SENT)).toBeVisible();
      await skip.click();
      await expect(page.locator("[data-verdict]")).toBeVisible();
      expect(await saved("attempts", rae)).toMatchObject([{ round: 1 }]);
    } finally {
      await cleanupLearner(rae);
    }
  });

test("in the practice card, closing and opening a question keeps its time and its answer", async ({ page }) => {
  const LOOKED_AT_MS = 1500;
  const rae = await userId("rae");
  await cleanupLearner(rae);
  try {
    const lesson = (await learn().from("lessons").select("id, lesson_concepts(concept_id)").eq("slug", "sums").single().throwOnError()).data!;
    const concepts = lesson.lesson_concepts.map((c) => c.concept_id as string);
    const now = new Date().toISOString();
    await learn().from("lesson_progress").insert({ user_id: rae, lesson_id: lesson.id, completed_at: now }).throwOnError();
    await learn().from("assessments").insert({ user_id: rae, lesson_id: lesson.id, concepts, prior: {}, finished_at: now, outcome: { concepts: Object.fromEntries(concepts.map((c) => [c, "secure"])), connected: null } }).throwOnError();
    await signIn(page, "rae");
    await page.goto("/lesson/sums/recall");
    const row = page.getByRole("region", { name: "Practice", exact: true }).locator("ol > li").first();
    const toggle = row.locator("[data-row]");
    const skip = row.getByRole("button", { name: "I don't know yet" });
    await toggle.click();
    await expect(skip).toBeVisible();
    await page.waitForTimeout(LOOKED_AT_MS);
    await loseNextAnswerReply(page, "**/recall");
    await skip.click();
    await expect(row.getByText(NOT_SENT)).toBeVisible();
    await toggle.click();
    await expect(skip).toBeHidden();
    await toggle.click();
    await skip.click();
    await expect(row.locator("[data-verdict]")).toBeVisible();
    const answers = await saved("practice_answers", rae);
    expect(answers).toMatchObject([{ round: 1 }]);
    expect(answers[0].milliseconds).toBeGreaterThan(LOOKED_AT_MS);
  } finally {
    await cleanupLearner(rae);
  }
});

test("a typed answer that gets a free try is timed up to the try that is saved", async ({ page }) => {
  const THINKING_MS = 1000;
  const rae = await userId("rae");
  await cleanupLearner(rae);
  try {
    const lesson = (await learn().from("lessons").select("id").eq("slug", "halve-it").single().throwOnError()).data!;
    await learn().from("lesson_progress").insert({ user_id: rae, lesson_id: lesson.id, completed_at: new Date().toISOString() }).throwOnError();
    await signIn(page, "rae");
    await page.goto("/practice");
    const cards = page.getByRole("feed").getByRole("article");
    await expect(cards.locator("input[data-gap]").first()).toBeVisible();
    const card = cards.nth(await cards.evaluateAll((all) => all.findIndex((c) => c.querySelector("input[data-gap]"))));
    await card.scrollIntoViewIfNeeded();
    for (const gap of await card.getByRole("textbox").all()) await gap.fill("x");
    for (const reply of ["Nothing is saved yet.", "Your next answer counts."]) {
      await card.getByRole("button", { name: "Check", exact: true }).click();
      await expect(card.getByText(reply)).toBeVisible();
      await page.waitForTimeout(THINKING_MS);
    }
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await expect(card.locator("[data-verdict]")).toBeVisible();
    const answers = await saved("practice_answers", rae);
    expect(answers).toHaveLength(1);
    expect(answers[0].milliseconds).toBeGreaterThan(2 * THINKING_MS);
  } finally {
    await cleanupLearner(rae);
  }
});

test("an answer whose reply is lost is saved once, even when the learner is signed out before sending it again", async ({ page, context }) => {
  const rae = await userId("rae");
  await cleanupLearner(rae);
  await enrol(rae);
  try {
    await signIn(page, "rae");
    await page.goto("/lesson/sums");
    const go = page.getByRole("button", { name: "Continue", exact: true });
    while (!(await check(page).count())) {
      await go.click();
      await expect(go.or(check(page))).toBeVisible();
    }
    const skip = page.getByRole("button", { name: "I don't know yet" });
    await loseNextAnswerReply(page, "**/lesson/sums");
    await skip.click();
    await expect(page.getByText(NOT_SENT)).toBeVisible();
    const signedIn = await context.cookies();
    await context.clearCookies();
    await skip.click();
    await expect(page.getByText(/signed out, so this/)).toBeVisible();
    await context.addCookies(signedIn);
    await skip.click();
    await expect(page.locator("[data-verdict]")).toBeVisible();
    expect(await saved("attempts", rae)).toMatchObject([{ round: 1 }]);
  } finally {
    await cleanupLearner(rae);
  }
});
