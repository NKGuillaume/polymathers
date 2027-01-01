import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const SMALL_PHONE = { width: 320, height: 640 };
const COMPUTER = { width: 1280, height: 900 };
const SMALLEST_TARGET = 44;

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const looksRight = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const found = (await new AxeBuilder({ page }).analyze()).violations.filter(({ impact }) => impact === "serious" || impact === "critical");
    expect(found).toEqual([]);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  for (const target of await page.locator(".figure button").all()) expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(SMALLEST_TARGET);
};

for (const [size, viewport] of Object.entries({ "small phone": SMALL_PHONE, computer: COMPUTER }))
  test(`a mean follows its rows, and luck piles up, on a ${size}`, async ({ page }) => {
    test.setTimeout(60_000);
    const yul = await userId("yul");
    await cleanupLearner(yul);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: yul, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    const says = (text: string) => page.getByRole("status").filter({ hasText: text });
    try {
      await page.setViewportSize(viewport);
      await page.goto("/sign-in");
      await page.getByLabel("Email or username").fill("yul");
      await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
      await button(page, "Sign in").click();
      await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
      await page.goto("/lesson/rows-and-luck");

      const monday = page.getByRole("slider", { name: "Monday" });
      await expect(page.getByRole("slider", { name: "Sunday" })).toBeDisabled();
      await monday.focus();
      for (let presses = 0; presses < 3; presses++) await page.keyboard.press("ArrowRight");
      await expect(monday).toHaveAttribute("aria-valuetext", "5 cups");
      await expect(says("Three more cups on one day.")).toBeVisible();
      await expect(says("Mean: 15 ÷ 3 = 5. Median: 5 cups")).toHaveCount(1);
      await looksRight(page);
      await button(page, "Start again").click();
      await expect(monday).toHaveAttribute("aria-valuetext", "2 cups");

      await button(page, "Continue").click();
      await button(page, "Throw once").click();
      await expect(says("Throws: 1.")).toHaveCount(1);
      await button(page, "Throw 100 times").click();
      await button(page, "Throw 100 times").click();
      await expect(says("The columns have a shape now.")).toBeVisible();
      await looksRight(page);
      await button(page, "4").click();
      await expect(button(page, "4")).toHaveAttribute("aria-pressed", "true");
      await expect(says("Throws: nothing yet")).toHaveCount(1);

      await button(page, "Continue").click();
      await page.getByRole("textbox").fill("4");
      await button(page, "Check").click();
      await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
      expect(problems).toEqual([]);
    } finally {
      await cleanupLearner(yul);
    }
  });
