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

test("a result with a missed idea counts it in the headline and never says complete", async ({ page }) => {
  const pam = await userId("pam");
  await cleanupLearner(pam);
  await enrol(pam);
  try {
    await signIn(page, "pam");
    await page.goto("/lesson/averages/recall");
    await page.getByRole("button", { name: "Start", exact: true }).click();
    const seeResult = page.getByRole("button", { name: "See your result" });
    const nextQuestion = page.getByRole("button", { name: "Next question" });
    await expect(async () => {
      if (await nextQuestion.count()) await nextQuestion.click();
      if (!(await seeResult.count())) await page.getByRole("button", { name: "I don't know yet" }).click({ timeout: 2_000 });
      await expect(seeResult).toBeVisible({ timeout: 2_000 });
    }).toPass({ timeout: 25_000 });
    await seeResult.click();
    await expect(page.getByRole("heading", { name: /^Lesson done, \d+ ideas? to practise$/, level: 1 })).toBeVisible();
    await expect(page.getByText("Needs practice").first()).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);
  } finally {
    await cleanupLearner(pam);
  }
});
