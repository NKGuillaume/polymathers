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
/** A real finger: the browser itself decides whether it scrolls or drags. */
async function touch(page: Page, from: { x: number; y: number }, to: { x: number; y: number }) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type: "touchStart" | "touchMove" | "touchEnd", p?: { x: number; y: number }) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: p ? [p] : [] });
  await send("touchStart", from);
  for (let i = 1; i <= 10; i++) await send("touchMove", { x: from.x + ((to.x - from.x) * i) / 10, y: from.y + ((to.y - from.y) * i) / 10 });
  await send("touchEnd");
  await cdp.detach();
}

test("endless practice: answer, move on, swipe past, never run out, and leave no trace", async ({ page }) => {
  test.setTimeout(120_000);
  const gus = await userId("gus"); // its own learner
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
    await expect(cards).toHaveCount(5); // 4 tasks, then a new round
    await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0); // the feed has the whole phone
    const sent = await page.content();
    expect(sent).not.toMatch(RECALL); // the recall is not finished
    expect(sent).not.toMatch(/An ordered list of numbers|2 plus 2 is 4|The running total grows|A series adds the terms|answer_key|reference_answer/);
    await axe(page);

    // answered in place; the next one by keyboard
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

    // an unanswered one can be swiped past
    await touch(page, { x: 370, y: 600 }, { x: 370, y: 200 });
    await at(2);

    // one notch of a mouse wheel is enough, either way
    await feed.hover();
    await page.mouse.wheel(0, 100);
    await at(3);
    await page.waitForTimeout(200); // a pause: the next notch is a new spin
    await page.mouse.wheel(0, -100);
    await at(2);

    // a piece under the finger is dragged, and the feed stays where it is
    const gaps = cards.filter({ hasText: "Say what a sequence is" }).filter({ has: page.getByRole("button", { name: "Check", exact: true }) }).first();
    await gaps.evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
    const before = await feed.evaluate((e) => e.scrollTop);
    const centre = async (name: string | RegExp) => {
      const b = (await gaps.getByRole("button", { name }).boundingBox())!;
      return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    };
    await touch(page, await centre(/^order$/), await centre(/^Gap 2/));
    await expect(gaps.getByRole("button", { name: "Gap 2: order" })).toBeVisible();
    expect(await feed.evaluate((e) => e.scrollTop)).toBe(before);

    // more arrive before the end; a failed fetch says so and can be retried
    await page.route("**/practice", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
    await feed.evaluate((e) => e.scrollTo({ top: e.scrollHeight, behavior: "instant" }));
    await expect.poll(async () => (await cards.count()) > 5).toBe(true);
    for (let i = 0; i < 6 && !(await page.getByRole("button", { name: "Retry" }).count()); i++) {
      await feed.evaluate((e) => e.scrollTo({ top: e.scrollHeight, behavior: "instant" }));
      await page.waitForTimeout(200);
    }
    await expect(page.getByText("Couldn't load more questions.")).toBeVisible();
    await page.unroute("**/practice");
    const had = (await cards.count()) - 1; // the notice is the last one
    await page.getByRole("button", { name: "Retry" }).click();
    await expect(cards.nth(had + 4)).toBeAttached();
    await at(had);
    await expect(cards.nth(had)).toBeFocused();
    const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
    expect(sw).toBeLessThanOrEqual(cw);

    for (const t of ["attempts", "assessments", "concept_state"]) expect((await learn().from(t).select("user_id").eq("user_id", gus).throwOnError()).data, t).toEqual([]);

    // once the recall is finished its questions join in: 5 of 6 are drawn, so at least one shows
    await learn().from("lesson_progress").update({ completed_at: new Date().toISOString() }).eq("user_id", gus).throwOnError();
    await page.reload();
    await expect(cards.filter({ hasText: RECALL }).first()).toBeAttached();
  } finally {
    await cleanupLearner(gus);
  }
});
