import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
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
const seriousOrCritical = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");

test("a lesson says when the learner's place wasn't saved, and saves it on request", async ({ page }) => {
  const dee = await userId("dee");
  await cleanupLearner(dee);
  await enrol(dee);
  const reached = async () => (await learn().from("lesson_progress").select("section_reached").eq("user_id", dee).maybeSingle().throwOnError()).data?.section_reached ?? null;
  const unsaved = page.getByText("Your place in this lesson wasn't saved.");
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page, "dee");
    await page.route("**/lesson/sums", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
    await page.goto("/lesson/sums");
    await expect(unsaved).toBeVisible();
    await expect(page.getByRole("link", { name: "Leave the lesson. Your place isn't saved." })).toBeVisible();
    expect(await reached()).toBeNull();
    expect(await seriousOrCritical(page)).toEqual([]);

    await page.unroute("**/lesson/sums");
    await page.getByRole("button", { name: "Save again" }).click();
    await expect(unsaved).toBeHidden();
    await expect(page.getByRole("link", { name: "Leave the lesson. Your place is saved." })).toBeVisible();
    expect(await reached()).toBe("sequence");
  } finally {
    await cleanupLearner(dee);
  }
});

test("a learner who was signed out is told so, and comes back to the lesson after signing in", async ({ page }) => {
  const gus = await userId("gus");
  await cleanupLearner(gus);
  await enrol(gus);
  try {
    await page.setViewportSize({ width: 320, height: 640 });
    await signIn(page, "gus");
    await page.goto("/pathways/series-basics");
    await page.route("**/lesson/sums", async (route) => {
      if (route.request().method() === "POST") await page.context().clearCookies();
      await route.continue();
    });
    await page.goto("/lesson/sums");
    await expect(page.getByText("You're signed out, so your place wasn't saved.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Save again" })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.unroute("**/lesson/sums");
    await page.getByRole("link", { name: "Sign in", exact: true }).click();
    await page.getByLabel("Email or username").fill("gus");
    await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    await expect(page.getByRole("link", { name: "Leave the lesson. Your place is saved." })).toBeVisible();
  } finally {
    await cleanupLearner(gus);
  }
});
