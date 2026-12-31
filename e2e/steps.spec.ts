import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });
const onward = (page: Page) => button(page, "Continue").click();
const attempts = async (learner: string) => (await learn().from("attempts").select("score, confidence").eq("user_id", learner).order("created_at").throwOnError()).data!;
const axe = async (page: Page) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    const found = (await new AxeBuilder({ page }).analyze()).violations.filter(({ impact }) => impact === "serious" || impact === "critical");
    expect(found).toEqual([]);
  }
};

test("a guess is answered later, a tip is dragged, tapped and stepped, and a question is answered in steps", async ({ page }) => {
  test.setTimeout(120_000);
  const sam = await userId("sam");
  await cleanupLearner(sam);
  const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
  await learn().from("enrollments").insert({ user_id: sam, pathway_id: pathway.id }).throwOnError();
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/sign-in");
    await page.getByLabel("Email or username").fill("sam");
    await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
    await button(page, "Sign in").click();
    await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
    await page.goto("/lesson/follow-the-arrow");

    await button(page, "Up first").click();
    await axe(page);
    await onward(page);

    const tip = page.getByRole("button", { name: /^walk: / });
    await expect(tip).toHaveAccessibleName(/^walk: 3 across, 1 up/);
    await expect(button(page, "Double it")).toHaveCount(0);
    const place = (await tip.locator("circle").first().boundingBox())!;
    await page.mouse.move(place.x + place.width / 2, place.y + place.height / 2);
    await page.mouse.down();
    await page.mouse.move(2000, -2000, { steps: 3 });
    await page.mouse.up();
    await expect(tip).toHaveAccessibleName(/^walk: 6 across, 6 up/);
    await tip.focus();
    for (const key of ["ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowLeft", "ArrowDown", "ArrowDown", "ArrowDown"]) await page.keyboard.press(key);
    await expect(page.getByRole("status").filter({ hasText: "One across and three up." })).toBeVisible();
    await axe(page);
    await button(page, "Double it").click();
    await expect(tip).toHaveAccessibleName(/^walk: 2 across, 6 up/);
    await button(page, "Double it").click();
    await expect(page.getByText("That lands outside the picture.")).toBeVisible();
    await onward(page);

    await button(page, "Big numbers go first").click();
    await expect(page.getByText("You guessed up first.")).toBeVisible();
    await expect(page.getByText("Size does not decide it.")).toBeVisible();
    await axe(page);
    await onward(page);

    await expect(button(page, "Check")).toBeDisabled();
    const walk = page.getByRole("button", { name: /^walk: / });
    await walk.focus();
    for (const key of ["ArrowRight", "ArrowUp", "ArrowUp", "ArrowUp"]) await page.keyboard.press(key);
    await button(page, "Check").dblclick();
    await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
    await expect(page.getByText("One across and three up.")).toHaveCount(1);
    expect(await attempts(sam)).toEqual([{ score: 1, confidence: null }]);
    await axe(page);
    await onward(page);

    await expect(page.getByText("Which line is the mistake?")).toBeVisible();
    await expect(page.getByRole("button", { name: /print\(twice\)/ })).toHaveCount(0);
    await button(page, "High").click();
    await page.getByRole("button", { name: /print\(twice\)/ }).click();
    await page.route("**/lesson/**", (route) => (route.request().method() === "POST" ? route.abort() : route.continue()));
    await button(page, "Check").click();
    await expect(page.getByText("Not sent. Check your connection and try again.")).toBeVisible();
    await page.unroute("**/lesson/**");
    await button(page, "Check").click();
    await expect(page.getByText("That line is fine.")).toBeVisible();
    await button(page, "np.array").click();
    await axe(page);
    await button(page, "Check").click();
    await page.getByRole("button", { name: "* repeats a list" }).click();
    await button(page, "Check").click();
    await expect(page.getByRole("group", { name: "Partly there" })).toBeVisible();
    await expect.poll(async () => (await attempts(sam))[1]).toEqual({ score: 0.6, confidence: "high" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await axe(page);
    await onward(page);

    await expect(page.getByText("Another question on an idea you missed.")).toBeVisible();
    await page.getByRole("button", { name: /both = one/ }).click();
    await button(page, "Check").click();
    await button(page, "Arrays").click();
    await button(page, "Check").click();
    await expect(page.getByRole("group", { name: "Correct" })).toBeVisible();
    await onward(page);
    await expect(button(page, "Start the checkpoint")).toBeVisible();
  } finally {
    await cleanupLearner(sam);
  }
});

test("a learner who doesn't know can say so before saying how sure they are", async ({ page }) => {
  const sam = await userId("sam");
  await cleanupLearner(sam);
  const pathway = (await learn().from("pathways").select("id").eq("slug", "working-arrows").single().throwOnError()).data!;
  await learn().from("enrollments").insert({ user_id: sam, pathway_id: pathway.id }).throwOnError();
  try {
    await page.goto("/sign-in");
    await page.getByLabel("Email or username").fill("sam");
    await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
    await button(page, "Sign in").click();
    await page.waitForURL(({ pathname }) => pathname !== "/sign-in");
    await page.goto("/lesson/follow-the-arrow");
    for (let card = 0; card < 3; card++) await onward(page);
    await expect(button(page, "Check")).toBeVisible();
    await page.waitForTimeout(800);
    await button(page, "I don't know yet").click();
    await onward(page);
    await expect(page.getByText("How sure are you?")).toBeVisible();
    await page.waitForTimeout(800);
    await button(page, "I don't know yet").click();
    await expect(page.getByText("That line is fine.")).toHaveCount(0);
    await expect(page.getByText("The answer:")).toBeVisible();
    await expect(page.getByText("How sure are you?")).toHaveCount(0);
  } finally {
    await cleanupLearner(sam);
  }
});
