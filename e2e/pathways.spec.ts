import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, learn, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

test("Start lesson 1 enrols and opens it; the pathway then says Start, and Continue after lesson 1 is completed", async ({ page }) => {
  const ada = await userId("ada");
  const lessons = (await learn().from("lessons").select("id, slug").in("slug", ["sums", "averages"]).order("position").throwOnError()).data!;
  await cleanupLearner(ada);
  try {
    await signIn(page, "ada");
    await expect(page).toHaveURL(/\/today$/);
    await page.goto("/pathways");
    await expect(page.getByRole("heading", { name: "Pathways", level: 1 })).toBeVisible();
    await page.getByRole("link", { name: /Series Basics/ }).click();

    await expect(page.getByRole("heading", { name: "Series Basics", level: 1 })).toBeVisible();
    await expect(page.getByRole("region", { name: "By the end you can" }).getByRole("listitem")).toHaveText(["Describe a sequence", "Compute a finite sum"]);
    await expect(page.locator("main ol > li")).toHaveText([/Sums/, /Averages/]);
    await page.getByRole("button", { name: "Start lesson 1" }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    await page.goto("/pathways/series-basics");
    await expect(page.getByText("0 of 2 lessons", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Start", exact: true })).toHaveAttribute("href", "/lesson/sums");

    await learn().from("lesson_progress").upsert({ user_id: ada, lesson_id: lessons[0].id, completed_at: new Date().toISOString() }).throwOnError();
    await page.reload();
    await expect(page.getByText("1 of 2 lessons", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Continue", exact: true })).toHaveAttribute("href", "/lesson/averages");
    await expect(page.getByRole("button", { name: "Start lesson 1" })).toHaveCount(0);

    for (const colorScheme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme });
      const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(violations).toEqual([]);
    }
  } finally {
    await cleanupLearner(ada);
  }
});

test("an unknown pathway says so", async ({ page }) => {
  await signIn(page, "bea");
  await page.goto("/pathways/no-such-pathway");
  await expect(page.getByRole("heading", { name: "Page not found", level: 1 })).toBeVisible();
});

test("a new learner's Today starts the first lesson in one press, and the lesson can be read by keyboard", async ({ page }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  try {
    await signIn(page, "hal");
    await page.goto("/today");
    await page.getByRole("button", { name: /^Start: Series Basics/ }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    const skip = page.getByRole("button", { name: "I don't know yet" });
    const reading = page.getByRole("heading", { name: "What is a sequence", level: 2 });
    await expect(reading).toBeVisible();
    await expect(skip).toHaveCount(0);
    await page.keyboard.press("ArrowRight");
    await expect(page.getByText("Say what a sequence is.")).toBeVisible();
    await expect(reading).toHaveCount(0);
    await skip.click();
    await expect(page.getByRole("group", { name: "Here is how it works" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByText("This list should count up by two. Find the mistake.")).toBeVisible();
  } finally {
    await cleanupLearner(hal);
  }
});

test("a lesson opened before its pathway was started can be begun at the top of the page, without scrolling", async ({ page }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page, "hal");
    await page.goto("/lesson/averages/read");
    const start = page.getByRole("button", { name: "Start this lesson" });
    await expect(start).toBeInViewport({ ratio: 1 });
    await start.click();
    await expect(page).toHaveURL(/\/lesson\/averages$/);
    await expect(page.getByText(/^Page 1 of \d+$/)).toBeVisible();
    await page.goto("/lesson/averages/read");
    await expect(page.getByRole("heading", { name: "Averages", level: 1 })).toBeVisible();
    await expect(start).toHaveCount(0);
  } finally {
    await cleanupLearner(hal);
  }
});

test("a lesson opened before its pathway was started can be begun from its full version", async ({ page }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  try {
    await signIn(page, "hal");
    await page.goto("/lesson/averages");
    await expect(page).toHaveURL(/\/lesson\/averages\/read$/);
    await expect(page.getByRole("link", { name: "Back to the pathway" }).first()).toHaveAttribute("href", "/pathways/series-basics");
    await page.getByRole("button", { name: "Do the lesson step by step" }).click();
    await expect(page).toHaveURL(/\/lesson\/averages$/);
    await expect(page.getByText(/^Page 1 of \d+$/)).toBeVisible();
  } finally {
    await cleanupLearner(hal);
  }
});

test("a finished pathway names the one that builds on it", async ({ page }) => {
  const hal = await userId("hal");
  await cleanupLearner(hal);
  try {
    const { data } = await learn().from("pathways").select("id, lessons(id)").eq("slug", "series-basics").single().throwOnError();
    await learn().from("enrollments").insert({ user_id: hal, pathway_id: data!.id }).throwOnError();
    await learn().from("lesson_progress").insert(data!.lessons.map((lesson) => ({ user_id: hal, lesson_id: lesson.id, completed_at: new Date().toISOString() }))).throwOnError();
    await signIn(page, "hal");
    await page.goto("/pathways/series-basics");
    await expect(page.getByText("Every lesson done. Reviews keep it fresh.")).toBeVisible();
    await expect(page.getByText("Its lessons build on 1 idea you learned here.")).toBeVisible();
    await page.getByRole("link", { name: "Next: Worked Examples" }).click();
    await expect(page).toHaveURL(/\/pathways\/worked-examples$/);
  } finally {
    await cleanupLearner(hal);
  }
});

test("a tapped link shows a loading screen at once, before the slow page arrives", async ({ page }) => {
  const SLOW_ANSWER_MS = 4_000;
  await signIn(page, "bea");
  await page.goto("/today");
  await page.waitForLoadState("networkidle");
  await page.route("**/pathways?*", async (route) => {
    if (!route.request().headers()["next-router-prefetch"]) await new Promise((answer) => setTimeout(answer, SLOW_ANSWER_MS));
    await route.continue();
  });
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pathways", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Loading" })).toBeVisible({ timeout: SLOW_ANSWER_MS / 2 });
  await expect(page.getByRole("heading", { name: "Pathways", level: 1 })).toBeVisible({ timeout: SLOW_ANSWER_MS * 2 });
  await expect(page.getByRole("status").filter({ hasText: "Loading" })).toHaveCount(0);
});
