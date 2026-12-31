import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const PHONE = { width: 390, height: 844 };
const SMALLEST_PHONE = { width: 320, height: 700 };
const COMPUTER = { width: 1280, height: 900 };
const SMALLEST_TARGET = 44;

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const card = (page: Page, name: string) => page.locator("[data-item]").filter({ has: page.locator("[data-label]").getByText(name, { exact: true }) });
const dot = (page: Page, name: string) => card(page, name).locator("[data-dot]");
const mine = (page: Page) => page.getByRole("list", { name: "Your lines" }).getByRole("button");
const lines = (page: Page, look: string) => page.locator(`[data-line="${look}"]`);
const looksRight = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const found = (await new AxeBuilder({ page }).analyze()).violations.filter(({ impact }) => impact === "serious" || impact === "critical");
    expect(found).toEqual([]);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  for (const target of await page.locator("[data-item], ul button").all()) expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(SMALLEST_TARGET);
};
const drag = async (page: Page, from: string, to: string) => {
  const [start, end] = [(await dot(page, from).boundingBox())!, (await card(page, to).boundingBox())!];
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  await page.mouse.move(end.x + end.width / 2, end.y + end.height / 2, { steps: 6 });
  await page.mouse.up();
};

for (const [size, viewport] of Object.entries({ phone: PHONE, computer: COMPUTER }))
  test(`lines are drawn by dragging, by tapping and by keyboard, and taken away again, on a ${size}`, async ({ page }) => {
    test.setTimeout(90_000);
    const wes = await userId("wes");
    await cleanupLearner(wes);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: wes, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    try {
      await page.setViewportSize(viewport);
      await page.goto("/sign-in");
      await page.getByLabel("Email or username").fill("wes");
      await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
      await button(page, "Sign in").click();
      await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
      await page.goto("/lesson/what-connects");
      await button(page, "Continue").click();
      const check = button(page, "Check");
      await expect(check).toBeVisible();
      await expect(check).toBeDisabled();

      await drag(page, "Math", "Art");
      await expect(mine(page)).toHaveCount(1);
      await expect(lines(page, "drawn")).toHaveCount(1);
      await drag(page, "Art", "Math");
      await expect(mine(page)).toHaveCount(0);
      await expect(check).toBeDisabled();

      await card(page, "Math").click();
      await expect(card(page, "Math")).toHaveAttribute("aria-pressed", "true");
      await card(page, "Math").click();
      await expect(card(page, "Math")).toHaveAttribute("aria-pressed", "false");
      await card(page, "Math").click();
      await card(page, "Physics").click();
      await expect(page.getByRole("status").filter({ hasText: /Line drawn: Math to Physics/ })).toHaveCount(1);

      await card(page, "Music").focus();
      await page.keyboard.press("Enter");
      await card(page, "Art").focus();
      await page.keyboard.press("Space");
      await expect(mine(page)).toHaveCount(2);
      await looksRight(page);
      await page.setViewportSize(SMALLEST_PHONE);
      await looksRight(page);
      await page.setViewportSize(viewport);
      await test.info().attach("drawn", { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });

      await check.click();
      await expect(page.getByText("Ben takes both Physics and Art.")).toBeVisible();
      await expect([await lines(page, "right").count(), await lines(page, "missed").count(), await lines(page, "extra").count()]).toEqual([1, 1, 1]);
      await expect(page.getByText("You left it out")).toBeVisible();
      await expect(page.getByText("You drew, but it does not belong")).toBeVisible();
      await looksRight(page);
      await test.info().attach("graded", { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      await button(page, "Continue").click();

      await expect(page.getByText("The choir and the band share a drummer.")).toBeVisible();
      await card(page, "The band").click();
      await card(page, "The choir").click();
      await card(page, "The play").click();
      await card(page, "The band").click();
      await mine(page).first().click();
      await expect(mine(page)).toHaveCount(1);
      await expect(page.locator("[data-item]:focus")).toHaveCount(1);
      await button(page, "I don't know yet").click();
      await expect(page.getByRole("list", { name: "The right lines" }).getByRole("listitem")).toHaveCount(2);
      expect(problems).toEqual([]);
    } finally {
      await cleanupLearner(wes);
    }
  });
