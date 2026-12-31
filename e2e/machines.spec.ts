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
  test(`the grid follows its landing spots, a flat machine can't be undone, and a table flips, on a ${size}`, async ({ page }) => {
    test.setTimeout(120_000);
    const tia = await userId("tia");
    await cleanupLearner(tia);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: tia, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    try {
      await page.setViewportSize(viewport);
      await page.goto("/sign-in");
      await page.getByLabel("Email or username").fill("tia");
      await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
      await button(page, "Sign in").click();
      await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
      await page.goto("/lesson/move-the-grid");

      const first = page.getByRole("button", { name: /^1st landing spot: / });
      const second = page.getByRole("button", { name: /^2nd landing spot: / });
      await first.scrollIntoViewIfNeeded();
      const from = await middleOf(first);
      const oneUp = from.x - (await middleOf(second)).x;
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      await page.mouse.move(from.x + 3 * oneUp, from.y, { steps: 6 });
      await expect(first).toHaveAccessibleName(/^1st landing spot: 4 across, 0 up/);
      await expect(page.getByRole("status").filter({ hasText: "Twice as wide." })).toHaveCount(0);
      await page.mouse.move(from.x + oneUp, from.y, { steps: 4 });
      await expect(page.getByRole("status").filter({ hasText: "Put the 1st dot on [2, 0]." })).toBeVisible();
      await page.mouse.up();
      await expect(first).toHaveAccessibleName(/^1st landing spot: 2 across, 0 up/);
      await expect(page.getByRole("status").filter({ hasText: "Twice as wide." })).toBeVisible();
      await looksRight(page);
      await second.focus();
      for (const key of ["ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowDown"]) await page.keyboard.press(key);
      await expect(page.getByRole("status").filter({ hasText: "Squashed flat." })).toBeVisible();
      await button(page, "Continue").click();

      await button(page, "Double").click();
      await expect(page.getByRole("status").filter({ hasText: "Twice as big." })).toBeVisible();
      await button(page, "Double").click();
      await button(page, "Double").click();
      await expect(page.getByText(/^That lands outside the picture/)).toBeVisible();
      await button(page, "Flatten").click();
      await button(page, "Undo").click();
      await expect(page.getByText(/^No way back/)).toBeVisible();
      await looksRight(page);
      await button(page, "Continue").click();

      const table = page.getByRole("table");
      await table.getByRole("button", { name: "2", exact: true }).click();
      await expect(page.getByText("seen[1][0] = 2")).toBeVisible();
      await button(page, "Flip the table").click();
      await table.getByRole("button", { name: "2", exact: true }).click();
      await expect(page.getByText("seen.T[0][1] = 2")).toBeVisible();
      await expect(page.getByRole("status").filter({ hasText: "Same number, other way round." })).toBeVisible();
      await looksRight(page);
      await button(page, "Continue").click();

      await expect(page.getByRole("img", { name: /corners/ }).or(page.getByRole("group", { name: /corners/ }))).toBeVisible();
      await page.getByRole("textbox").fill("3");
      await button(page, "Check").click();
      await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
      await looksRight(page);
      expect(problems).toEqual([]);
    } finally {
      await cleanupLearner(tia);
    }
  });
