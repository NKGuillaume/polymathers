import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const PHONE = { width: 390, height: 844 };
const COMPUTER = { width: 1280, height: 900 };
const SMALLEST_TARGET = 44;

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const middleOf = async (spot: Locator) => {
  const box = (await spot.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
};
const looksRight = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const found = (await new AxeBuilder({ page }).analyze()).violations.filter(({ impact }) => impact === "serious" || impact === "critical");
    expect(found).toEqual([]);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  for (const target of await page.locator(".figure button").all()) expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(SMALLEST_TARGET);
};

for (const [size, viewport] of Object.entries({ phone: PHONE, computer: COMPUTER }))
  test(`a shadow slides along its line, a line turns through the dots, and the squares follow a fit, on a ${size}`, async ({ page }) => {
    test.setTimeout(120_000);
    const uma = await userId("uma");
    await cleanupLearner(uma);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: uma, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    const says = (text: string) => page.getByRole("status").filter({ hasText: text });
    try {
      await page.setViewportSize(viewport);
      await page.goto("/sign-in");
      await page.getByLabel("Email or username").fill("uma");
      await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
      await button(page, "Sign in").click();
      await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
      await page.goto("/lesson/shadows-and-lines");

      const spot = page.getByRole("button", { name: /^The spot on the line: / });
      await spot.scrollIntoViewIfNeeded();
      await spot.focus();
      await page.keyboard.press("ArrowRight");
      const oneStep = await middleOf(spot);
      await page.keyboard.press("ArrowLeft");
      const from = await middleOf(spot);
      const [across, up] = [oneStep.x - from.x, oneStep.y - from.y];
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      await page.mouse.move(from.x + 3 * across, from.y + 3 * up, { steps: 6 });
      await expect(spot).toHaveAccessibleName(/3 across, 3 up/);
      await expect(says("Closest at a right angle.")).toHaveCount(0);
      await page.mouse.up();
      await expect(says("Closest at a right angle.")).toBeVisible();
      await looksRight(page);
      await button(page, "Continue").click();

      const line = page.getByRole("button", { name: /^The line: / });
      await line.focus();
      for (const key of ["ArrowUp", "ArrowUp", "ArrowUp"]) await page.keyboard.press(key);
      await expect(says("All dots lie on it.")).toBeVisible();
      await looksRight(page);
      await button(page, "Continue").click();

      await page.getByRole("button", { name: /^Left end: / }).focus();
      await page.keyboard.press("ArrowUp");
      await page.getByRole("button", { name: /^Right end: / }).focus();
      for (const key of ["ArrowUp", "ArrowUp", "ArrowUp", "ArrowUp"]) await page.keyboard.press(key);
      await expect(says("No line does better.")).toBeVisible();
      await looksRight(page);
      await button(page, "Continue").click();

      await page.getByRole("textbox").fill("3");
      await button(page, "Check").click();
      await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
      expect(problems).toEqual([]);
    } finally {
      await cleanupLearner(uma);
    }
  });
