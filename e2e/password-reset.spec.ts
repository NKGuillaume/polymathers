import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

const LOCAL_MAILBOX = "http://127.0.0.1:54324/api/v1";

const seriousOrCritical = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");

async function resetLink(email: string): Promise<string> {
  let html = "";
  await expect(async () => {
    const found = await (await fetch(`${LOCAL_MAILBOX}/search?query=${encodeURIComponent(`to:"${email}"`)}`)).json();
    expect(found.messages.length).toBeGreaterThan(0);
    html = (await (await fetch(`${LOCAL_MAILBOX}/message/${found.messages[0].ID}`)).json()).HTML;
  }).toPass({ timeout: 15_000 });
  return /href="([^"]+)"/.exec(html)![1].replaceAll("&amp;", "&");
}

test("a learner who forgot their password sets a new one from the email, and only the new one works", async ({ page, browser }) => {
  test.setTimeout(90_000);
  const db = localDb();
  const name = `reset_${randomUUID().slice(0, 8)}`;
  const email = `${name}@example.test`;
  const [oldPassword, newPassword] = [`old-${randomUUID()}`, `new-${randomUUID()}`];
  const { data, error } = await db.auth.admin.createUser({ email, password: oldPassword, email_confirm: true });
  if (error) throw error;
  await db.schema("learn").from("profiles").insert({ user_id: data.user.id, username: name, timezone: "UTC", verified_human: true }).throwOnError();
  const other = await browser.newPage();
  const signIn = async (tab: Page, password: string) => {
    await tab.goto("/sign-in");
    await tab.getByLabel("Email or username").fill(name);
    await tab.getByLabel("Password", { exact: true }).fill(password);
    await tab.getByRole("button", { name: "Sign in", exact: true }).click();
  };
  try {
    await signIn(other, oldPassword);
    await other.waitForURL(/\/today$/);
    await other.goto("/new-password");
    await expect(other).toHaveURL(/\/forgot-password$/);
    const withoutLink = await other.evaluate(async () => (await fetch("/api/auth/new-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: "taken-over" }) })).status);
    expect(withoutLink).toBe(401);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/new-password");
    await expect(page).toHaveURL(/\/forgot-password$/);
    await page.goto("/sign-in");
    await page.getByRole("link", { name: "Forgot your password?" }).click();
    await expect(page.getByRole("heading", { name: "Forgot your password?", level: 1 })).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);
    await page.getByLabel("Email or username").fill(name);
    await page.getByRole("button", { name: "Email me a link" }).click();
    await expect(page.getByText("If you have an account, a link is on its way to your email.")).toBeVisible();

    for (const again of [name, `${name}_mistyped`]) {
      await page.goto("/forgot-password");
      await page.getByLabel("Email or username").fill(again);
      await page.getByRole("button", { name: "Email me a link" }).click();
      await expect(page.getByText("If you have an account, a link is on its way to your email.")).toBeVisible();
    }
    const link = await resetLink(email);
    await page.goto(link);
    await expect(page).toHaveURL(/\/new-password$/);
    await expect(page.getByText(email)).toBeVisible();
    expect(await seriousOrCritical(page)).toEqual([]);
    await page.getByLabel("New password").fill(oldPassword);
    await page.getByRole("button", { name: "Save new password" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "That's already your password." })).toBeVisible();
    await page.getByLabel("New password").fill("a".repeat(73));
    await page.getByRole("button", { name: "Save new password" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "That password is too long." })).toBeVisible();
    await page.getByLabel("New password").fill(newPassword);
    await page.getByRole("button", { name: "Save new password" }).dblclick();
    await expect(page.getByText("Your new password is saved, and you're signed in.")).toBeVisible();
    await page.getByRole("link", { name: "Go to Today" }).click();
    await expect(page).toHaveURL(/\/today$/);

    await other.goto("/today");
    await expect(other).toHaveURL(/\/sign-in/);
    await page.context().clearCookies();
    await page.goto(link);
    await expect(page).toHaveURL(/\/sign-in/);
    await signIn(page, oldPassword);
    await expect(page.getByRole("alert").filter({ hasText: "Wrong email/username or password." })).toBeVisible();
    await signIn(page, newPassword);
    await page.waitForURL(/\/today$/);
  } finally {
    await other.close();
    await db.auth.admin.deleteUser(data.user.id);
  }
});
