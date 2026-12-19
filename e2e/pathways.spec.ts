import AxeBuilder from "@axe-core/playwright";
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

test("enrol in the fixture pathway, then Start, then Continue after lesson 1 is completed", async ({ page }) => {
  const learn = localDb().schema("learn");
  const ada = (await learn.from("profiles").select("user_id").eq("username", "ada").single().throwOnError()).data!;
  const lessons = (await learn.from("lessons").select("id, slug").in("slug", ["sums", "averages"]).order("position").throwOnError()).data!;
  // learner data on fixture lessons would block publishing content/ again (orphan check), so leave none behind
  const reset = async () => {
    await learn.from("lesson_progress").delete().eq("user_id", ada.user_id).throwOnError();
    await learn.from("enrollments").delete().eq("user_id", ada.user_id).throwOnError();
  };
  await reset();
  try {
    await signIn(page, "ada");
    await expect(page).toHaveURL(/\/pathways$/); // signed-in users land on Pathways
    await expect(page.getByRole("heading", { name: "Pathways", level: 1 })).toBeVisible();
    await page.getByRole("link", { name: /Series Basics/ }).click();

    await expect(page.getByRole("heading", { name: "Series Basics", level: 1 })).toBeVisible();
    await expect(page.getByRole("main").getByRole("listitem")).toHaveText([/Sums/, /Averages/]); // position order, published only
    await page.getByRole("button", { name: "Enrol" }).click();
    await expect(page.getByText("0 of 2 lessons", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Start", exact: true })).toHaveAttribute("href", "/lesson/sums");

    await learn.from("lesson_progress").insert({ user_id: ada.user_id, lesson_id: lessons[0].id, completed_at: new Date().toISOString() }).throwOnError();
    await page.reload();
    await expect(page.getByText("1 of 2 lessons", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Continue", exact: true })).toHaveAttribute("href", "/lesson/averages");
    await expect(page.getByRole("button", { name: "Enrol" })).toHaveCount(0);

    for (const colorScheme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme });
      const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(violations).toEqual([]);
    }
  } finally {
    await reset();
  }
});

test("an unknown pathway is a 404", async ({ page }) => {
  await signIn(page, "bea");
  const res = await page.goto("/pathways/no-such-pathway");
  expect(res?.status()).toBe(404);
});
