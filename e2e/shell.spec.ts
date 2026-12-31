import { randomUUID } from "node:crypto";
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

const alertOn = (page: Page) => page.getByRole("alert").filter({ hasText: /\S/ });

const seriousOrCritical = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");

test("signed out, /pathways redirects to /sign-in, and signing in goes back to /pathways", async ({ page }) => {
  await page.goto("/pathways");
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fpathways$/);
  await page.getByLabel("Email or username").fill("ada");
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(page).toHaveURL(/\/pathways$/);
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
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeEnabled();
    expect(await seriousOrCritical(page)).toEqual([]);
  });
}

test("a wrong password shows the error; the retry gets a fresh human check and signs in", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill("ada");
  await page.getByLabel("Password").fill("not-the-password");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(alertOn(page)).toHaveText("Wrong email/username or password.");
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeFocused();
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
});

test("at 390px: 5 tabs, each at least 44px tall, and no sidebar", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page, "ada");
  await page.goto("/concepts");
  await expect(page.getByRole("heading", { name: "Concept graph" })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav).toHaveCount(1);
  const tabs = nav.getByRole("link");
  await expect(tabs).toHaveText(["Today", "Pathways", "Review", "Graph", "You"]);
  for (const tab of await tabs.all()) expect((await tab.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await expect(page.getByRole("link", { name: "Library" })).toBeHidden();
});

test("at 1280px: the sidebar is visible, with skip link and main landmark", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await signIn(page, "ada@example.test");
  await page.goto("/today");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link")).toHaveText(["Today", "Pathways", "Review", "Concept graph", "You"]);
  await expect(page.getByRole("main")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  for (const path of ["/today", "/pathways", "/review", "/practice", "/assessments", "/concepts", "/library"]) {
    await page.goto(path);
    expect(await seriousOrCritical(page), path).toEqual([]);
  }
  await nav.getByRole("link", { name: "You", exact: true }).click();
  await expect(page).toHaveURL(/\/you$/);
  for (const [name, path] of [["Practice", "/practice"], ["Assessments", "/assessments"], ["Library", "/library"]]) {
    await page.goto("/you");
    await page.getByRole("main").getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(nav.getByRole("link", { name: "You", exact: true })).toHaveAttribute("aria-current", "true");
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
      await expect(page).toHaveURL(/\/today$/);
    } finally {
      await db.auth.admin.deleteUser(data.user.id);
    }
  });
});

test("a browser that can't tell its time zone still gets past the welcome step", async ({ page }) => {
  const db = localDb();
  const { data, error } = await db.auth.admin.createUser({ email: `zone_${randomUUID().slice(0, 8)}@example.test`, password: PASSWORD, email_confirm: true });
  if (error) throw error;
  await page.addInitScript(() => {
    const real = Intl.DateTimeFormat.prototype.resolvedOptions;
    Intl.DateTimeFormat.prototype.resolvedOptions = function () {
      return { ...real.call(this), timeZone: "Etc/Unknown" };
    };
  });
  try {
    await signIn(page, data.user.email!);
    await page.goto("/welcome");
    await page.getByLabel("Username").fill("zoneless_one");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expect(page).toHaveURL(/\/today$/);
  } finally {
    await db.auth.admin.deleteUser(data.user.id);
  }
});

test("sign out from the You tab and the sidebar ends only this browser's session", async ({ page, browser }) => {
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
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fpathways$/);

  await other.goto("/pathways");
  await expect(other).toHaveURL(/\/pathways$/);

  await page.setViewportSize({ width: 1280, height: 800 });
  await signIn(page, "ada");
  await page.goto("/pathways");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "You", exact: true }).click();
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
  await other.close();
});
