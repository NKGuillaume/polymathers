import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const PHONE = { width: 390, height: 844 };
const COMPUTER = { width: 1280, height: 900 };
const SMALLEST_TARGET = 44;
const RUNNERS_AT_START = 50;
const RUNNERS_WANTED = 20;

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

for (const [size, viewport] of Object.entries({ phone: PHONE, computer: COMPUTER }))
  test(`a slider moves people between the groups, and the answer stays in sight, on a ${size}`, async ({ page }) => {
    test.setTimeout(60_000);
    const xia = await userId("xia");
    await cleanupLearner(xia);
    const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
    await learn().from("enrollments").insert({ user_id: xia, pathway_id: pathway.id }).throwOnError();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    const says = (text: string) => page.getByRole("status").filter({ hasText: text });
    try {
      await page.setViewportSize(viewport);
      await page.goto("/sign-in");
      await page.getByLabel("Email or username").fill("xia");
      await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
      await button(page, "Sign in").click();
      await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
      await page.goto("/lesson/a-crowd");

      const answer = page.locator(".figure").getByText("10 of 20: 50%", { exact: true });
      const runners = page.getByRole("slider", { name: "Runners", exact: false }).first();
      await runners.focus();
      await expect(answer).toBeInViewport();
      const answerBox = (await answer.boundingBox())!;
      expect(answerBox.y + answerBox.height).toBeLessThan((await button(page, "Continue").boundingBox())!.y);
      expect(answerBox.y).toBeLessThan((await runners.boundingBox())!.y);

      await button(page, "Swimmers").click();
      await expect(button(page, "Swimmers")).toHaveAttribute("aria-pressed", "true");
      await expect(says("Half of them run.")).toBeVisible();
      await looksRight(page);

      await runners.focus();
      for (let presses = 0; presses < RUNNERS_AT_START && (await runners.getAttribute("aria-valuetext")) !== String(RUNNERS_WANTED); presses++) await page.keyboard.press("ArrowLeft");
      await expect(says("Now few swimmers run.")).toBeVisible();
      await expect(says("Runners among swimmers: 4 of 20: 20%")).toHaveCount(1);

      await button(page, "Start again").click();
      await expect(runners).toHaveAttribute("aria-valuetext", String(RUNNERS_AT_START));
      await expect(answer).toBeVisible();

      await button(page, "Continue").click();
      await page.getByRole("textbox").fill("60");
      await button(page, "Check").click();
      await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
      expect(problems).toEqual([]);
    } finally {
      await cleanupLearner(xia);
    }
  });
