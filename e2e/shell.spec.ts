import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

const PASSWORD = process.env.E2E_PASSWORD!;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click(); // enabled once the human check has passed
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

// Next's route announcer is also role="alert" (always empty): match the one with text
const alertOn = (page: Page) => page.getByRole("alert").filter({ hasText: /\S/ });

const seriousOrCritical = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");

test("signed out, /pathways redirects to /sign-in", async ({ page }) => {
  await page.goto("/pathways");
  await expect(page).toHaveURL(/\/sign-in$/);
});

test("sign-in: one visible 'Email or username' label, password, human check and Google", async ({ page }) => {
  await page.goto("/sign-in");
  await expect(page.locator("label", { hasText: "Email or username" })).toBeVisible();
  await expect(page.getByLabel("Email or username")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue with Google" })).toBeVisible();
});

test("a failed Google sign-in (callback error) is announced on /sign-in", async ({ page }) => {
  await page.goto("/sign-in?error=callback");
  await expect(alertOn(page)).toHaveText("Couldn't finish signing you in. If you used an email link, try signing in below.");
});

for (const colorScheme of ["dark", "light"] as const) {
  test(`axe: no serious or critical violations on /sign-in (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/sign-in");
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeEnabled(); // the widget has rendered
    expect(await seriousOrCritical(page)).toEqual([]);
  });
}

test("a wrong password shows the error; the retry gets a fresh human check and signs in", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("ada");
  await page.getByLabel("Password").fill("not-the-password");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(alertOn(page)).toHaveText("Wrong email/username or password.");
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeFocused(); // focus survives the reset
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
});

test("at 390px: 5 tabs, each at least 44px tall, and no sidebar", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page, "ada");
  await page.goto("/concepts");
  await expect(page.getByRole("heading", { name: "Concept map" })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav).toHaveCount(1);
  const tabs = nav.getByRole("link");
  await expect(tabs).toHaveText(["Today", "Pathways", "Review", "Map", "You"]);
  for (const tab of await tabs.all()) expect((await tab.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByRole("link", { name: "Library" })).toBeHidden();
});

test("at 1280px: the sidebar is visible, with skip link and main landmark", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await signIn(page, "ada@example.test");
  await page.goto("/today");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link")).toHaveText(["Today", "Pathways", "Review", "Practice", "Assessments", "Concept map", "Library", "Profile"]);
  await expect(page.getByRole("link", { name: "You" })).toBeHidden();
  await expect(page.getByRole("main")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  for (const path of ["/today", "/pathways", "/review", "/practice", "/assessments", "/concepts", "/library"]) {
    await page.goto(path);
    expect(await seriousOrCritical(page), path).toEqual([]);
  }
});

test.describe("welcome", () => {
  test.use({ timezoneId: "Europe/Paris" });

  test("a user without a profile is sent to /welcome, which asks for a username and sends the browser time zone", async ({ page }) => {
    const db = localDb();
    const { data, error } = await db.auth.admin.createUser({ email: `t12_${randomUUID().slice(0, 8)}@example.test`, password: PASSWORD, email_confirm: true });
    if (error) throw error;
    try {
      await signIn(page, data.user.email!);
      await page.goto("/today");
      await expect(page).toHaveURL(/\/welcome$/);
      await page.getByLabel("Username").fill("t12_newcomer");
      const sent = page.waitForRequest("**/api/profile");
      await page.getByRole("button", { name: "Continue", exact: true }).click();
      expect((await sent).postDataJSON()).toMatchObject({ username: "t12_newcomer", timezone: "Europe/Paris" });
      // no invite list: an account made outside the app finishes setup
      await expect(page).toHaveURL(/\/today$/);
    } finally {
      await db.auth.admin.deleteUser(data.user.id);
    }
  });
});

test("sign out from the You tab and the sidebar ends only this browser's session", async ({ page, browser }) => {
  // another session of the same account (as study-scheduler would hold): a local sign-out must leave it alive
  const other = await browser.newPage();
  await signIn(other, "ada");

  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page, "ada");
  await page.goto("/pathways");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "You" }).click();
  await expect(page).toHaveURL(/\/you$/);
  expect(await seriousOrCritical(page)).toEqual([]);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/sign-in$/);
  await page.goto("/pathways");
  await expect(page).toHaveURL(/\/sign-in$/);

  await other.goto("/pathways");
  await expect(other).toHaveURL(/\/pathways$/);

  // the sidebar's Profile reaches the same page
  await page.setViewportSize({ width: 1280, height: 800 });
  await signIn(page, "ada");
  await page.goto("/pathways");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Profile" }).click();
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
  await other.close();
});
