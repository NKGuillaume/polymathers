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
const loseNextReply = (page: Page, path: string) =>
  page.route(path, async (route) => {
    if (route.request().method() !== "POST") return route.fallback();
    await route.fetch();
    await route.abort("connectionreset");
    await page.unroute(path);
  });
const check = (page: Page) => page.getByRole("button", { name: "Check", exact: true });
const NOT_SENT = /Not sent\. Check your connection/;

test("a missed lesson task is saved as round 1, and its repeat as round 2 with a time of its own", async ({ page }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  await enrol(hal);
  try {
    await signIn(page, "hal");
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

    const answers = await saved("attempts", hal);
    const missed = answers.filter((a) => a.exercise_id === answers[0].exercise_id);
    expect(missed.map((a) => a.round)).toEqual([1, 2]);
    expect(answers.filter((a) => a.exercise_id !== answers[0].exercise_id).every((a) => a.round === 1)).toBe(true);
    expect(new Set(answers.map((a) => a.answer_id)).size).toBe(answers.length);
    for (const { milliseconds } of answers) expect(milliseconds).toBeGreaterThan(0);
  } finally {
    await cleanupLearner(hal);
  }
});

test("a checkpoint answer whose reply is lost can be sent again: same verdict, saved once, the last one too", async ({ page }) => {
  test.setTimeout(120_000);
  const hal = await userId("hal");
  await cleanupLearner(hal);
  await enrol(hal);
  try {
    await signIn(page, "hal");
    await page.goto("/lesson/sums");
    await finishLesson(page);
    await learn().from("attempts").delete().eq("user_id", hal).throwOnError();
    await page.getByRole("button", { name: "Start the checkpoint" }).click();

    const onward = page.getByRole("button", { name: /^(Next question|See your result)$/ });
    let answered = 0;
    for (let last = false; !last; ) {
      await expect(page.getByText(`Question ${answered + 1}`)).toBeVisible();
      if (await page.getByRole("radio").count()) await page.getByRole("radio", { name: /1 \+ 2 \+ 3/ }).check({ force: true });
      else await page.getByRole("textbox").fill((await page.getByRole("textbox").evaluate((e) => e.tagName)) === "TEXTAREA" ? "The sum of the terms" : "12");
      await loseNextReply(page, "**/recall");
      await check(page).click();
      await expect(page.getByText(NOT_SENT)).toBeVisible();
      answered++;
      expect(await saved("attempts", hal)).toHaveLength(answered);
      await check(page).click();
      await expect(onward).toBeVisible();
      expect(await saved("attempts", hal)).toHaveLength(answered);
      last = (await onward.innerText()) === "See your result";
      await onward.click();
    }
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();
    expect(answered).toBeGreaterThan(1);
  } finally {
    await cleanupLearner(hal);
  }
});

test("a practice answer sent again after a lost reply is saved once", async ({ page }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  try {
    const lesson = (await learn().from("lessons").select("id").eq("slug", "sums").single().throwOnError()).data!;
    await learn().from("lesson_progress").insert({ user_id: hal, lesson_id: lesson.id, section_reached: "sequence" }).throwOnError();
    await signIn(page, "hal");
    await page.goto("/practice");
    const card = page.getByRole("feed").getByRole("article").first();
    await solve(card);
    await loseNextReply(page, "**/practice");
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await expect(card.getByText(NOT_SENT)).toBeVisible();
    await card.getByRole("button", { name: "Check", exact: true }).click();
    await expect(page.getByText("1 answered, 1 right")).toBeVisible();
    const answers = await saved("practice_answers", hal);
    expect(answers).toHaveLength(1);
    expect(answers[0]).toMatchObject({ round: 1, answer_id: expect.any(String) });
    expect(answers[0].milliseconds).toBeGreaterThan(0);
  } finally {
    await cleanupLearner(hal);
  }
});

test("in a lesson, a lost reply followed by another answer is a second try, and signing out loses nothing", async ({ page, context }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  await enrol(hal);
  try {
    await signIn(page, "hal");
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
    await expect(page.getByText(/signed out/)).toBeVisible();
    expect(await saved("attempts", hal)).toEqual([]);
    await context.addCookies(signedIn);

    await loseNextReply(page, "**/lesson/sums");
    await check(page).click();
    await expect(page.getByText(NOT_SENT)).toBeVisible();
    await page.getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByRole("heading", { name: "Here is how it works" })).toBeVisible();
    expect((await saved("attempts", hal)).map((a) => a.round)).toEqual([1, 2]);
  } finally {
    await cleanupLearner(hal);
  }
});
