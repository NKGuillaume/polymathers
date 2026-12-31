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
  test(`a spot finds the crossing, a dial moves a line and a step clears a row, on a ${size}`, async ({ page }, info) => {
    test.setTimeout(120_000);
    const vic = await userId("vic");
    await cleanupLearner(vic);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: vic, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    const says = (text: string) => page.getByRole("status").filter({ hasText: text });
    const picture = (name: string) => page.screenshot({ path: info.outputPath(`${name}-${size}.png`), fullPage: true });
    try {
      await page.setViewportSize(viewport);
      await page.goto("/sign-in");
      await page.getByLabel("Email or username").fill("vic");
      await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
      await button(page, "Sign in").click();
      await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
      await page.goto("/lesson/where-lines-cross");

      const spot = page.getByRole("button", { name: /^taste: / });
      await spot.scrollIntoViewIfNeeded();
      await spot.focus();
      await page.keyboard.press("ArrowLeft");
      const oneLeft = await middleOf(spot);
      await page.keyboard.press("ArrowDown");
      const oneDown = await middleOf(spot);
      const step = oneDown.y - oneLeft.y;
      await page.mouse.move(oneDown.x, oneDown.y);
      await page.mouse.down();
      await page.mouse.move(oneDown.x - 2 * step, oneDown.y, { steps: 6 });
      await expect(spot).toHaveAccessibleName(/1 action, 3 romance/);
      await page.mouse.up();
      await expect(says("taste at [1, 3] fits 1st film")).toHaveCount(1);
      await page.keyboard.press("ArrowRight");
      for (const key of ["ArrowDown", "ArrowDown"]) await page.keyboard.press(key);
      await expect(says("Only the crossing fits.")).toBeVisible();
      await looksRight(page);
      await picture("spot");
      await button(page, "Continue").click();

      await button(page, "More: Its rating").click();
      await expect(says("The second says nothing new.")).toBeVisible();
      await expect(says("Spots that fit: endlessly many")).toHaveCount(1);
      await looksRight(page);
      await picture("dial");
      await button(page, "Continue").click();

      const clear = button(page, "2nd − 1st");
      await clear.click();
      await expect(says("The crossing stayed.")).toBeVisible();
      await expect(page.getByRole("row", { name: "2nd 1 0 2" })).toBeVisible();
      for (let press = 0; press < 3; press++) await clear.click();
      await looksRight(page);
      await picture("step");
      await button(page, "Continue").click();

      await page.getByRole("textbox").fill("3");
      await button(page, "Check").click();
      await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
      await picture("question");
      expect(problems).toEqual([]);
    } finally {
      await cleanupLearner(vic);
    }
  });
