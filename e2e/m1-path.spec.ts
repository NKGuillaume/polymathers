import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, finishLesson, finishRecall, learn, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;
const DESKTOP = { width: 1280, height: 900 };
const PHONE = { width: 390, height: 844 };

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

test("M1 path: sign in, start a pathway, open lesson 1, read more, finish the recall, review when due", async ({ page }) => {
  test.setTimeout(150_000);
  const fay = await userId("fay");
  await cleanupLearner(fay);
  try {
    await page.setViewportSize(DESKTOP);
    await signIn(page, "fay");
    await page.goto("/pathways/series-basics");
    await page.getByRole("button", { name: "Start lesson 1" }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    await expect(page.getByRole("heading", { name: "Sums", level: 1 })).toBeVisible();

    await page.getByRole("link", { name: "Read more" }).click();
    await expect(page).toHaveURL(/\/lesson\/sums\/read/);

    await page.goto("/lesson/sums");
    await finishLesson(page);
    await page.getByRole("button", { name: "Start the checkpoint" }).click();
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();

    const concept = (await learn().from("concepts").select("id").eq("slug", "series").single().throwOnError()).data!;
    const row = (await learn().from("concept_state").select("due").eq("user_id", fay).eq("concept_id", concept.id).single().throwOnError()).data!;
    expect(new Date(row.due!).getTime()).toBeGreaterThan(Date.now());

    await learn().from("concept_state").update({ due: new Date(Date.now() - 60_000).toISOString() }).eq("user_id", fay).throwOnError();
    await page.goto("/today");
    await page.getByRole("link", { name: /^Review 1 idea/ }).click();
    await page.setViewportSize(PHONE);
    await page.getByRole("button", { name: "Start review" }).click();
    const checkButton = page.getByRole("button", { name: "Check", exact: true });
    await expect(checkButton).toBeVisible();
    const isOnTop = await checkButton.evaluate((button) => {
      const { left, top, width, height } = button.getBoundingClientRect();
      return button.contains(document.elementFromPoint(left + width / 2, top + height / 2));
    });
    expect(isOnTop).toBe(true);
    await page.setViewportSize(DESKTOP);
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Review complete", level: 1 })).toBeVisible();

    await page.goto("/lesson/averages/read");
    await page.getByRole("radio", { name: "In depth" }).check({ force: true });
    await expect(page.getByText("squared deviations")).toBeVisible();
  } finally {
    await cleanupLearner(fay);
  }
});
