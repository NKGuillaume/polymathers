import { expect, test, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

const learn = () => localDb().schema("learn");
// fay is this spec's own learner; learner data on fixture lessons would block publishing content/ again (orphan check)
const reset = async (uid: string) => {
  for (const t of ["attempts", "concept_state", "tutor_threads", "lesson_progress", "enrollments"])
    await learn().from(t).delete().eq("user_id", uid).throwOnError();
};

test("M1 path: sign in, enrol, open lesson 1, ask the tutor, submit the end check, review is scheduled", async ({ page }) => {
  test.setTimeout(120_000);
  const fay = (await learn().from("profiles").select("user_id").eq("username", "fay").single().throwOnError()).data!.user_id as string;
  await reset(fay);
  try {
    await page.setViewportSize({ width: 1280, height: 900 });
    await signIn(page, "fay");
    await page.goto("/pathways/series-basics");
    await page.getByRole("button", { name: "Enrol" }).click();
    await expect(page.getByText("0 of 2 lessons", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Start", exact: true }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    await expect(page.getByRole("heading", { name: "Sums", level: 1 })).toBeVisible();

    const tutor = page.getByRole("complementary", { name: "Tutor" });
    await tutor.getByLabel("Ask about this section").fill("What is a sequence?");
    await tutor.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(tutor.getByRole("log").getByRole("link", { name: /Placeholder Open Algebra/ })).toBeVisible({ timeout: 15_000 });

    const end = page.getByRole("region", { name: /^Explain what a series is/ });
    await end.getByLabel("Your answer").fill("The sum of the terms");
    await end.getByRole("button", { name: "Submit" }).click();
    await expect(end.getByRole("status")).toContainText("Fake feedback");

    const concept = (await learn().from("concepts").select("id").eq("slug", "series").single().throwOnError()).data!;
    const row = (await learn().from("concept_state").select("due").eq("user_id", fay).eq("concept_id", concept.id).single().throwOnError()).data!;
    expect(new Date(row.due!).getTime()).toBeGreaterThan(Date.now());
  } finally {
    await reset(fay);
  }
});
