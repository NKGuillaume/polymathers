import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, finishLesson, finishRecall, learn, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

// fay is this spec's own learner

test("M1 path: sign in, enrol, open lesson 1, ask the tutor, finish the recall, review when due", async ({ page }) => {
  test.setTimeout(150_000);
  const fay = await userId("fay");
  await cleanupLearner(fay);
  try {
    await page.setViewportSize({ width: 1280, height: 900 });
    await signIn(page, "fay");
    await page.goto("/pathways/series-basics");
    await page.getByRole("button", { name: "Enrol" }).click();
    await expect(page.getByText("0 of 2 lessons", { exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Start", exact: true }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    await expect(page.getByRole("heading", { name: "Sums", level: 1 })).toBeVisible();

    await page.getByRole("link", { name: "Read more or ask the tutor" }).click();
    const tutor = page.getByRole("complementary", { name: "Tutor" });
    await tutor.getByLabel("Ask about this section").fill("What is a sequence?");
    await tutor.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(tutor.getByRole("log").getByRole("link", { name: /Placeholder Open Algebra/ })).toBeVisible({ timeout: 15_000 });

    await page.goto("/lesson/sums");
    await finishLesson(page);
    await page.getByRole("button", { name: "Start the checkpoint" }).click();
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();

    const concept = (await learn().from("concepts").select("id").eq("slug", "series").single().throwOnError()).data!;
    const row = (await learn().from("concept_state").select("due").eq("user_id", fay).eq("concept_id", concept.id).single().throwOnError()).data!;
    expect(new Date(row.due!).getTime()).toBeGreaterThan(Date.now());

    // once it is due, Today leads with the review, and the review can be done
    await learn().from("concept_state").update({ due: new Date(Date.now() - 60_000).toISOString() }).eq("user_id", fay).throwOnError();
    await page.goto("/today");
    await page.getByRole("link", { name: /^Review 2/ }).click();
    await page.getByRole("button", { name: "Start review" }).click();
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Review complete", level: 1 })).toBeVisible();

    // the section with three levels opens on one of them and can be switched
    await page.goto("/lesson/averages/read");
    await page.getByRole("radio", { name: "In depth" }).check({ force: true });
    await expect(page.getByText("squared deviations")).toBeVisible();
  } finally {
    await cleanupLearner(fay);
  }
});
