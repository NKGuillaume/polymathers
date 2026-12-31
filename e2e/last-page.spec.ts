import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const LESSON = "/lesson/follow-the-arrow";
const PATHWAY = "working-arrows";
const CARDS_BEFORE_THE_FIRST_TASK = 3;
const SAVE_TIMEOUT_MS = 10_000;
const DOUBLE_TAP_GUARD_MS = 800;

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const onward = (page: Page) => button(page, "Continue");
const signIn = async (page: Page) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("lia");
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await button(page, "Sign in").click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
};
const guess = (page: Page) => button(page, "Up first");
const board = (page: Page) => page.getByRole("heading", { name: "Grab the tip" });
const ask = (page: Page) => button(page, "Big numbers go first");
const firstTask = (page: Page) => page.getByText("Put the arrow where the list says.");
const secondTask = (page: Page) => page.getByText("Which line is the mistake?");
const recap = (page: Page) => page.getByRole("region", { name: "Today you learned" });
const miss = async (page: Page) => {
  const dontKnow = button(page, "I don't know yet");
  for (;;) {
    await expect(onward(page).or(dontKnow)).toBeVisible();
    if (await onward(page).count()) return onward(page).click();
    await page.waitForTimeout(DOUBLE_TAP_GUARD_MS);
    if (await dontKnow.count()) await dontKnow.click({ timeout: DOUBLE_TAP_GUARD_MS }).catch(() => {});
  }
};

let lia: string;
const lastPage = async () => (await learn().from("lesson_progress").select("last_place").eq("user_id", lia).maybeSingle().throwOnError()).data?.last_place?.page ?? null;
const savedAfter = async (before: string | null, act: () => Promise<void>) => {
  await act();
  await expect.poll(lastPage, { timeout: SAVE_TIMEOUT_MS }).not.toBe(before);
  return lastPage();
};

test.beforeEach(async ({ page }) => {
  lia = await userId("lia");
  await cleanupLearner(lia);
  const pathway = (await learn().from("pathways").select("id").eq("slug", PATHWAY).single().throwOnError()).data!;
  await learn().from("enrollments").insert({ user_id: lia, pathway_id: pathway.id }).throwOnError();
  await signIn(page);
});
test.afterEach(async () => {
  const lia = await userId("lia");
  await cleanupLearner(lia);
});

test("every page comes back after a reload and on another device, also one the learner went back to", async ({ page, browser }) => {
  test.setTimeout(120_000);
  let saved = await savedAfter(null, async () => void (await page.goto(LESSON)));
  for (const shown of [guess, board, ask, firstTask]) {
    await expect(shown(page)).toBeVisible();
    await page.reload();
    await expect(shown(page)).toBeVisible();
    if (shown !== firstTask) saved = await savedAfter(saved, () => onward(page).click());
  }
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const other = await phone.newPage();
    await signIn(other);
    await other.goto(LESSON);
    await expect(firstTask(other)).toBeVisible();
    expect(await lastPage()).toBe(saved);
  } finally {
    await phone.close();
  }
});

test("Back inside the lesson is remembered too", async ({ page }) => {
  let saved = await savedAfter(null, async () => void (await page.goto(LESSON)));
  saved = await savedAfter(saved, () => onward(page).click());
  saved = await savedAfter(saved, () => onward(page).click());
  await savedAfter(saved, () => button(page, "Back").click());
  await page.reload();
  await expect(board(page)).toBeVisible();
});

test("the browser's Back button returns to the page the learner left, with what they missed", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto(LESSON);
  await onward(page).click();
  await page.getByRole("link", { name: "Read more" }).click();
  await expect(page).toHaveURL(/\/read/);
  await page.goBack();
  await expect(board(page)).toBeVisible();

  await onward(page).click();
  await onward(page).click();
  await miss(page);
  await expect(secondTask(page)).toBeVisible();
  await page.getByRole("link", { name: /^Leave the lesson/ }).click();
  await expect(page).toHaveURL(new RegExp(`/pathways/${PATHWAY}$`));
  await page.goBack();
  await expect(secondTask(page)).toBeVisible();
  await miss(page);
  await expect(page.getByText("Another question on an idea you missed.").or(page.getByText("Once more."))).toBeVisible();
});

test("pages turned faster than they can be saved still end on the newest one", async ({ page }) => {
  const SLOW_SAVE_MS = 1000;
  await page.goto(LESSON);
  await expect(guess(page)).toBeVisible();
  let saves = 0;
  await page.route(`**${LESSON}`, async (route) => {
    if (route.request().method() === "POST") {
      saves++;
      await new Promise((resolve) => setTimeout(resolve, SLOW_SAVE_MS));
    }
    await route.continue();
  });
  for (let card = 0; card < CARDS_BEFORE_THE_FIRST_TASK; card++) await onward(page).click();
  await expect.poll(lastPage, { timeout: SAVE_TIMEOUT_MS }).toBe("arrow/follow-the-arrow--land");
  expect(saves).toBeLessThanOrEqual(CARDS_BEFORE_THE_FIRST_TASK);
});

test("a learner who left at a missed question or at the recap comes back there, and the recap still lists the ideas", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto(LESSON);
  for (let card = 0; card < CARDS_BEFORE_THE_FIRST_TASK; card++) await onward(page).click();
  await miss(page);
  await miss(page);
  const again = page.getByText("Another question on an idea you missed.").or(page.getByText("Once more."));
  await expect(again).toBeVisible();
  await expect.poll(lastPage, { timeout: SAVE_TIMEOUT_MS }).toBe("end");
  await page.reload();
  await expect(again).toBeVisible();

  const lesson = (await learn().from("lessons").select("id").eq("slug", "follow-the-arrow").single().throwOnError()).data!;
  const tasks = (await learn().from("exercises").select("id, slug").eq("lesson_id", lesson.id).eq("kind", "check").throwOnError()).data!;
  await learn().from("attempts").insert(tasks.filter(({ slug }) => !slug.endsWith("mend-a-sum")).map(({ id }) => ({ user_id: lia, exercise_id: id, answer: "right", status: "graded", score: 1 }))).throwOnError();
  await page.reload();
  await expect(recap(page).getByRole("listitem")).toHaveCount(1);
});

test("a finished lesson opens at its first page", async ({ page }) => {
  const lesson = (await learn().from("lessons").select("id").eq("slug", "follow-the-arrow").single().throwOnError()).data!;
  await learn().from("lesson_progress").insert({ user_id: lia, lesson_id: lesson.id, section_reached: "arrow", last_place: { page: "end", levels: {} }, completed_at: new Date().toISOString() }).throwOnError();
  await page.goto(LESSON);
  await expect(page.getByText("Page 1 of 5")).toBeVisible();
});

test("the bar and the page count fit a phone and a computer, light and dark", async ({ page }) => {
  test.setTimeout(120_000);
  const SCREENS = { phone: { width: 320, height: 640 }, computer: { width: 1280, height: 900 } };
  const picture = async (moment: string) => {
    for (const [name, size] of Object.entries(SCREENS))
      for (const colorScheme of ["light", "dark"] as const) {
        await page.setViewportSize(size);
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${moment}, ${name}`).toBeLessThanOrEqual(0);
        expect((await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
        await page.screenshot({ path: test.info().outputPath(`${moment}-${name}-${colorScheme}.png`) });
      }
  };
  await page.goto(LESSON);
  await expect(page.getByText("Page 1 of 5")).toBeVisible();
  await picture("first-page");
  for (let card = 0; card < CARDS_BEFORE_THE_FIRST_TASK; card++) await onward(page).click();
  await expect(page.getByText("Page 4 of 5")).toBeVisible();
  await picture("question");
  await miss(page);
  await miss(page);
  await expect(page.getByText("2 missed questions left")).toBeVisible();
  await picture("missed-questions");
  await page.goto(`${LESSON}/read`);
  await expect(page.getByRole("heading", { name: "Follow the arrow", level: 1 })).toBeVisible();
  await expect(page.getByText(/^Idea \d+$/)).toHaveCount(0);
  await picture("full-version");
});
