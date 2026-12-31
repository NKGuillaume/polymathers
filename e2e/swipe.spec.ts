import { expect, test, type Locator, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const signIn = async (page: Page, identifier: string) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
};
const enrol = async (uid: string) => {
  const pathway = (await learn().from("pathways").select("id").eq("slug", "series-basics").single().throwOnError()).data!;
  await learn().from("enrollments").upsert({ user_id: uid, pathway_id: pathway.id }).throwOnError();
};

const SWIPE_PX = 90;
const SWIPE_STEPS = 10;
const SETTLE_CHECK_MS = 100;
async function swipe(page: Page, from: { x: number; y: number }, to: { x: number; y: number }, beforeLifting = async () => {}) {
  const finger = await page.context().newCDPSession(page);
  const send = (type: "touchStart" | "touchMove" | "touchEnd", at?: { x: number; y: number }) => finger.send("Input.dispatchTouchEvent", { type, touchPoints: at ? [at] : [] });
  await send("touchStart", from);
  for (let step = 1; step <= SWIPE_STEPS; step++) await send("touchMove", { x: from.x + ((to.x - from.x) * step) / SWIPE_STEPS, y: from.y + ((to.y - from.y) * step) / SWIPE_STEPS });
  await beforeLifting();
  await send("touchEnd");
  await finger.detach();
}

test.describe("with a finger", () => {
  test.use({ viewport: { width: 390, height: 420 }, hasTouch: true, isMobile: true });

  test("a swipe that starts on a piece scrolls the page, and the grip drags the piece", async ({ page }) => {
    const dee = await userId("dee");
    await cleanupLearner(dee);
    await enrol(dee);
    try {
      await signIn(page, "dee");
      await page.goto("/lesson/sums");
      const check = page.getByRole("button", { name: "Check", exact: true });
      const onward = page.getByRole("button", { name: "Continue", exact: true });
      while (!(await check.count())) {
        await onward.click();
        await expect(onward.or(check)).toBeVisible();
      }
      const piece = page.getByRole("button", { name: "list", exact: true });
      const grip = piece.locator("[data-grip]");
      await expect(grip).toBeVisible();
      const middle = async (target: Locator) => {
        const box = (await target.boundingBox())!;
        return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      };
      const scrolled = () => page.evaluate(() => scrollY);
      const settled = async () => {
        let before = -1;
        await expect.poll(async () => { const now = await scrolled(); const isStill = now === before; before = now; return isStill; }, { intervals: [SETTLE_CHECK_MS] }).toBe(true);
      };
      const centrePiece = () => piece.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));

      await centrePiece();
      const start = await scrolled();
      const label = await middle(piece.locator("span").last());
      await swipe(page, label, { x: label.x, y: label.y + (start > 0 ? SWIPE_PX : -SWIPE_PX) });
      await expect.poll(scrolled).not.toBe(start);
      await expect(page.getByRole("button", { name: "Gap 1: empty" })).toHaveCount(1);

      await settled();
      await centrePiece();
      const beforeDrag = await scrolled();
      await swipe(page, await middle(grip), await middle(page.getByRole("button", { name: /^Gap 1/ })), async () => expect(await scrolled()).toBe(beforeDrag));
      await expect(page.getByRole("button", { name: "Gap 1: list" })).toBeVisible();
      const nextLabel = page.getByRole("button", { name: "order", exact: true }).locator("span").last();
      await nextLabel.dispatchEvent("pointerdown", { pointerType: "touch", button: 0 });
      await nextLabel.dispatchEvent("click");
      await expect(page.getByRole("button", { name: "Gap 2: order" })).toBeVisible();
    } finally {
      await cleanupLearner(dee);
    }
  });
});
