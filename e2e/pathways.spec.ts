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
    await expect(page).toHaveURL(/\/today$/); // signed-in users land on Today
    await page.goto("/pathways");
    await expect(page.getByRole("heading", { name: "Pathways", level: 1 })).toBeVisible();
    await page.getByRole("link", { name: /Series Basics/ }).click();

    await expect(page.getByRole("heading", { name: "Series Basics", level: 1 })).toBeVisible();
    await expect(page.getByRole("region", { name: "By the end you can" }).getByRole("listitem")).toHaveText(["Describe a sequence", "Compute a finite sum"]);
    await expect(page.locator("main ol > li")).toHaveText([/Sums/, /Averages/]); // position order, published only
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

test("an unknown pathway is a 404", async ({ page }) => {
  await signIn(page, "bea");
  const res = await page.goto("/pathways/no-such-pathway");
  expect(res?.status()).toBe(404);
});

test("a new learner's Today starts the first lesson in one press, and the lesson can be read by keyboard", async ({ page }) => {
  const hal = await userId("hal"); // its own learner: tutor.spec uses eve
  await cleanupLearner(hal);
  try {
    await signIn(page, "hal");
    await page.goto("/today");
    await page.getByRole("button", { name: /^Start: Series Basics/ }).click();
    await expect(page).toHaveURL(/\/lesson\/sums$/);
    const at = (n: number) => expect(page.getByText(new RegExp(`^Screen ${n} / \\d+$`))).toBeVisible();
    await at(1);
    await page.keyboard.press("ArrowRight");
    await at(2);
    await page.keyboard.press("ArrowLeft");
    await at(1);
    await page.keyboard.press("Enter");
    await at(2);
    // Enter goes on from a verdict too, one screen for one press
    const check = page.getByRole("button", { name: "Check", exact: true });
    for (let i = 0; i < 9 && !(await check.count()); i++) await page.getByRole("button", { name: "Continue", exact: true }).click();
    const n = Number(/Screen (\d+)/.exec((await page.locator("header p").textContent())!)![1]);
    await page.getByRole("button", { name: "I don't know yet" }).click();
    await expect(page.getByRole("group", { name: "Here is how it works" })).toBeFocused();
    await page.keyboard.press("Enter");
    await at(n + 1);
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
    await expect(page).toHaveURL(/\/lesson\/averages\/read$/); // only enrolled learners can save tasks
    await expect(page.getByRole("link", { name: "Back to the pathway" }).first()).toHaveAttribute("href", "/pathways/series-basics");
    await page.getByRole("button", { name: "Do the lesson step by step" }).click();
    await expect(page).toHaveURL(/\/lesson\/averages$/);
    await expect(page.getByText(/^Screen 1 \/ \d+$/)).toBeVisible();
  } finally {
    await cleanupLearner(hal);
  }
});
