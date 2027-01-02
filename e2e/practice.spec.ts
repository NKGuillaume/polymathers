import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, solve, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;
const RECALL = /Which of these is a series|What is 2 \+ 4 \+ 6/;

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}
const axe = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(violations).toEqual([]);
  }
};
async function touch(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type: "touchStart" | "touchMove" | "touchEnd", p?: { x: number; y: number }) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: p ? [p] : [] });
  await send("touchStart", from);
  for (let i = 1; i <= 10; i++) await send("touchMove", { x: from.x + ((to.x - from.x) * i) / 10, y: from.y + ((to.y - from.y) * i) / 10 });
  await send("touchEnd");
  await cdp.detach();
}

test("endless practice: answer, move on, swipe past, never run out, and change no review", async ({ page }) => {
  test.setTimeout(120_000);
  const gus = await userId("gus");
  await cleanupLearner(gus);
  try {
    await signIn(page, "gus");
    await page.goto("/practice");
    await expect(page.getByRole("heading", { name: "Nothing to practise yet" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Choose a pathway" })).toHaveAttribute("href", "/pathways");
    await expect(page.getByRole("link", { name: "Leave practice" })).toBeVisible();
    await axe(page);

    const lesson = (await learn().from("lessons").select("id").eq("slug", "sums").single().throwOnError()).data!;
    await learn().from("lesson_progress").insert({ user_id: gus, lesson_id: lesson.id, section_reached: "sequence" }).throwOnError();
    await page.reload();
    const feed = page.getByRole("feed");
    const cards = feed.getByRole("article");
    const at = (i: number) => expect.poll(async () => Math.abs(Math.round((await cards.nth(i).boundingBox())!.y - (await feed.boundingBox())!.y))).toBe(0);
    await expect(cards).toHaveCount(10);
    await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
    const sent = await page.content();
    expect(sent).not.toMatch(RECALL);
    expect(sent).not.toMatch(/An ordered list of numbers|2 plus 2 is 4|The running total grows|A series adds the terms|answer_key|reference_answer/);
    await axe(page);

    const first = cards.first();
    await expect(first.getByRole("link", { name: "Sums" })).toHaveAttribute("href", "/lesson/sums/read");
    await solve(first);
    await first.getByRole("button", { name: "Check", exact: true }).click();
    await expect(first.getByRole("group", { name: "Correct" })).toBeFocused();
    await expect(page.getByText("1 answered, 1 right")).toBeVisible();
    await axe(page);
    await first.getByRole("button", { name: "Next", exact: true }).press("Enter");
    await at(1);
    await expect(cards.nth(1)).toBeFocused();

    await touch(page, { x: 370, y: 600 }, { x: 370, y: 200 });
    await at(2);

    await feed.hover();
    await page.mouse.wheel(0, 100);
    await at(3);
    await page.waitForTimeout(200);
    await page.mouse.wheel(0, -100);
    await at(2);

    const gaps = cards.filter({ hasText: "Say what a sequence is" }).filter({ has: page.getByRole("button", { name: "Check", exact: true }) }).first();
    await gaps.evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
    const before = await feed.evaluate((e) => e.scrollTop);
    const centre = async (name: string | RegExp) => {
      const b = (await gaps.getByRole("button", { name }).boundingBox())!;
      return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    };
    await touch(page, await centre(/^order$/), await centre(/^Gap 2/));
    await expect(gaps.getByRole("button", { name: "Gap 2: order" })).toBeVisible();
    const shaky = await centre(/^list$/);
    await touch(page, shaky, { x: shaky.x + 9, y: shaky.y + 3 });
    await expect(gaps.getByRole("button", { name: "Gap 1: list" })).toBeVisible();
    expect(await feed.evaluate((e) => e.scrollTop)).toBe(before);

    await page.route("**/practice", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
    await feed.evaluate((e) => e.scrollTo({ top: e.scrollHeight, behavior: "instant" }));
    await expect.poll(async () => (await cards.count()) > 10).toBe(true);
    for (let i = 0; i < 6 && !(await page.getByRole("button", { name: "Retry" }).count()); i++) {
      await feed.evaluate((e) => e.scrollTo({ top: e.scrollHeight, behavior: "instant" }));
      await page.waitForTimeout(200);
    }
    await expect(page.getByText("Couldn't load more questions.")).toBeVisible();
    await page.unroute("**/practice");
    const had = (await cards.count()) - 1;
    await page.getByRole("button", { name: "Retry" }).click();
    await expect(cards.nth(had + 9)).toBeAttached();
    await at(had);
    await expect(cards.nth(had)).toBeFocused();
    const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
    expect(sw).toBeLessThanOrEqual(cw);

    for (const t of ["attempts", "assessments", "concept_state"]) expect((await learn().from(t).select("user_id").eq("user_id", gus).throwOnError()).data, t).toEqual([]);
    expect((await learn().from("practice_answers").select("score, helped").eq("user_id", gus).throwOnError()).data).toEqual([{ score: 1, helped: false }]);

    await learn().from("lesson_progress").update({ completed_at: new Date().toISOString() }).eq("user_id", gus).throwOnError();
    await page.reload();
    await expect(cards.filter({ hasText: RECALL }).first()).toBeAttached();
  } finally {
    await cleanupLearner(gus);
  }
});

test("an idea missed in practice comes back, and opening its lesson makes the next solve a helped one", async ({ page }) => {
  const gus = await userId("gus");
  await cleanupLearner(gus);
  try {
    const lesson = (await learn().from("lessons").select("id").eq("slug", "sums").single().throwOnError()).data!;
    await learn().from("lesson_progress").insert({ user_id: gus, lesson_id: lesson.id, section_reached: "sequence" }).throwOnError();
    await signIn(page, "gus");
    await page.goto("/practice");
    const cards = page.getByRole("feed").getByRole("article");
    await expect(cards).toHaveCount(10);
    await expect(page.getByText("You missed this idea before.")).toHaveCount(0);
    await cards.first().getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByText("1 answered, 0 right")).toBeVisible();

    await page.reload();
    const back = cards.filter({ hasText: "You missed this idea before." }).first();
    await expect(back).toBeAttached();
    await axe(page);
    await cards.first().getByRole("link", { name: "Sums" }).click();
    await page.waitForURL("**/lesson/sums/read");
    await expect.poll(async () => (await learn().from("lesson_progress").select("opened_at").eq("user_id", gus).single().throwOnError()).data!.opened_at).not.toBeNull();
    await page.goto("/practice");
    await solve(cards.first());
    await cards.first().getByRole("button", { name: "Check", exact: true }).click();
    await expect(page.getByText("1 answered, 1 right")).toBeVisible();
    expect((await learn().from("practice_answers").select("score, helped").eq("user_id", gus).order("created_at").throwOnError()).data).toEqual([{ score: 0, helped: false }, { score: 1, helped: true }]);
  } finally {
    await cleanupLearner(gus);
  }
});

test("a due review answered in practice is no longer due", async ({ page }) => {
  const gus = await userId("gus");
  await cleanupLearner(gus);
  try {
    const lesson = (await learn().from("lessons").select("id, pathway_id").eq("slug", "sums").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: gus, pathway_id: lesson.pathway_id }).throwOnError();
    await learn().from("lesson_progress").insert({ user_id: gus, lesson_id: lesson.id, completed_at: "2026-12-01T00:00:00Z" }).throwOnError();
    const taught = (await learn().from("lesson_concepts").select("concept_id").eq("lesson_id", lesson.id).throwOnError()).data!;
    await learn().from("concept_state").insert(taught.map((c) => ({ user_id: gus, concept_id: c.concept_id, due: "2026-12-02T00:00:00Z" }))).throwOnError();
    await signIn(page, "gus");
    await page.goto("/practice");
    const card = page.getByRole("feed").getByRole("article").filter({ hasText: "Due for review." }).first();
    await card.scrollIntoViewIfNeeded();
    await card.getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByText("1 answered, 0 right")).toBeVisible();
    const state = (await learn().from("concept_state").select("due, evidence_count").eq("user_id", gus).gt("evidence_count", 0).throwOnError()).data!;
    expect(state).toHaveLength(1);
    expect(Date.parse(state[0].due)).toBeGreaterThan(Date.parse("2026-12-03T00:00:00Z"));
    expect((await learn().from("attempts").select("status, score").eq("user_id", gus).throwOnError()).data).toEqual([{ status: "graded", score: 0 }]);
  } finally {
    await cleanupLearner(gus);
  }
});

test("a stretch question is marked as a challenge, and a miss on it is neither counted nor saved", async ({ page }) => {
  const gus = await userId("gus");
  await cleanupLearner(gus);
  try {
    const lessons = (await learn().from("lessons").select("id, slug, pathway_id").in("slug", ["sums", "halve-it"]).throwOnError()).data!;
    const sums = lessons.find((lesson) => lesson.slug === "sums")!;
    const sequence = (await learn().from("concepts").select("id").eq("slug", "sequence").single().throwOnError()).data!;
    await learn().from("enrollments").insert(lessons.map((lesson) => ({ user_id: gus, pathway_id: lesson.pathway_id }))).throwOnError();
    await learn().from("lesson_progress").insert({ user_id: gus, lesson_id: sums.id, completed_at: "2026-12-01T00:00:00Z" }).throwOnError();
    await learn().from("concept_state").insert({ user_id: gus, concept_id: sequence.id, mastery: 0.8, evidence_count: 2, due: "2099-01-01T00:00:00Z" }).throwOnError();
    await signIn(page, "gus");
    await page.goto("/practice");
    const challenge = page.getByRole("feed").getByRole("article").filter({ hasText: "Challenge: you haven't learned this idea yet" });
    await expect(challenge).toHaveCount(1);
    await expect(challenge.getByRole("link").first()).toHaveAttribute("href", "/lesson/halve-it/read");
    await challenge.scrollIntoViewIfNeeded();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await axe(page);
    await challenge.getByRole("button", { name: "I don't know yet" }).click();
    await expect(challenge.getByRole("button", { name: "Next", exact: true })).toBeVisible();
    await expect(page.getByText(/answered,/)).toHaveCount(0);
    for (const table of ["practice_answers", "attempts"]) expect((await learn().from(table).select("id").eq("user_id", gus).throwOnError()).data, table).toEqual([]);
    expect((await learn().from("concept_state").select("concept_id").eq("user_id", gus).throwOnError()).data).toEqual([{ concept_id: sequence.id }]);
  } finally {
    await cleanupLearner(gus);
  }
});

async function finishWithOutcome(uid: string, lessonSlug: string, gapSlug: string | null) {
  const lesson = (await learn().from("lessons").select("id, lesson_concepts(concepts(id, slug))").eq("slug", lessonSlug).single().throwOnError()).data!;
  const concepts = lesson.lesson_concepts.map((row) => row.concepts as unknown as { id: string; slug: string });
  const finished_at = new Date().toISOString();
  await learn().from("lesson_progress").insert({ user_id: uid, lesson_id: lesson.id, completed_at: finished_at }).throwOnError();
  await learn().from("assessments").insert({
    user_id: uid, lesson_id: lesson.id, concepts: concepts.map((concept) => concept.id), prior: {}, finished_at,
    outcome: { concepts: Object.fromEntries(concepts.map((concept) => [concept.id, concept.slug === gapSlug ? "gap" : "secure"])), connected: null },
  }).throwOnError();
}

test("after a checkpoint, practice sits in its own card: the missed idea first, an earlier idea last", async ({ page }) => {
  const gus = await userId("gus");
  await cleanupLearner(gus);
  try {
    await finishWithOutcome(gus, "sums", null);
    await finishWithOutcome(gus, "halve-it", "binary-search");
    await signIn(page, "gus");
    await page.goto("/lesson/halve-it/recall");
    const card = page.getByRole("region", { name: "Practice", exact: true });
    const rows = card.locator("ol > li");
    await expect(rows).toHaveCount(4);
    await expect(rows.first()).toContainText(/Binary search\s*You missed this idea/);
    await expect(rows.last()).toContainText("From an earlier lesson");
    await expect(card.getByRole("link", { name: "Keep practising" })).toHaveAttribute("href", "/practice");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await axe(page);

    await rows.first().getByRole("button").focus();
    await page.keyboard.press("Enter");
    const skip = card.getByRole("button", { name: "I don't know yet" });
    await expect(skip).toHaveCount(1);
    await axe(page);
    await skip.focus();
    await page.keyboard.press("Enter");
    await expect(card.getByRole("group", { name: "Here is how it works" })).toBeFocused();
    await expect(card.getByText("1 of 4 answered")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(rows.nth(1).getByRole("button").first()).toBeFocused();
    await expect(rows.nth(1).getByRole("button").first()).toHaveAttribute("aria-expanded", "true");
    for (let i = 1; i < 4; i++) {
      await skip.click();
      await card.getByRole("button", { name: i < 3 ? "Next" : "Done", exact: true }).click();
    }
    await expect(card.getByText("4 of 4 answered")).toBeVisible();
    await expect(card.getByRole("link", { name: "Keep practising" })).toBeFocused();
    expect((await learn().from("practice_answers").select("score").eq("user_id", gus).throwOnError()).data).toHaveLength(4);
    const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
    expect(sw).toBeLessThanOrEqual(cw);
  } finally {
    await cleanupLearner(gus);
  }
});

test("after a first lesson with nothing missed, the card holds only that lesson's questions", async ({ page }) => {
  const gus = await userId("gus");
  await cleanupLearner(gus);
  try {
    await finishWithOutcome(gus, "sums", null);
    await signIn(page, "gus");
    await page.goto("/lesson/sums/recall");
    const rows = page.getByRole("region", { name: "Practice", exact: true }).locator("ol > li");
    await expect(rows).toHaveCount(3);
    await expect(rows.filter({ hasText: "From this lesson" })).toHaveCount(3);
  } finally {
    await cleanupLearner(gus);
  }
});

test("repair practice keeps a partial answer and checks a changed case", async ({ page }) => {
  await signIn(page, "gus");
  await page.goto("/practice");
  await page.getByRole("link", { name: "Fix an expression" }).click();
  const button = (name: string | RegExp) => page.getByRole("button", { name, exact: typeof name === "string", disabled: false });
  await button(/^Term 2/).press("Enter");
  await button("5").click();
  await button("Check repair").click();
  await expect(page.getByRole("status").filter({ hasText: "Keep that replacement" })).toBeVisible();
  await button("5 then 5").click();
  await button(/^Term 1/).click();
  await page.reload();
  await expect(page.getByRole("textbox")).toHaveValue("5");
  await page.getByRole("textbox").fill("5.0");
  await button("Check repair").click();
  await button("41").click();
  await expect(page.getByText("Solved with support")).toBeVisible();
  await button("Try a fresh one").click();
  await expect(button(/^Term 1, twelve/)).toBeVisible();
  await page.getByRole("link", { name: "Back to practice" }).click();
  await page.getByRole("link", { name: "Fix an algorithm" }).click();
  await button(/^Line 6/).click();
  await axe(page);
  await button(/lo = m \+ 1$/).click();
  await button("Check repair").click();
  await button("−1").click();
  await expect(page.getByText("Solved independently")).toBeVisible();
});
