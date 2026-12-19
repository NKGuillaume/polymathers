import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

const PASSWORD = process.env.E2E_PASSWORD!;
const SHOTS = process.env.E2E_SHOTS; // optional screenshot folder

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

let db: ReturnType<typeof localDb> | undefined;
const learn = () => (db ??= localDb()).schema("learn"); // one client: localDb() asks the CLI for keys each time
const userId = async (username: string) =>
  (await learn().from("profiles").select("user_id").eq("username", username).single().throwOnError()).data!.user_id as string;
// eve is this spec's own learner; learner data on fixture lessons would block publishing content/ again (orphan check)
const reset = async (uid: string) => {
  await learn().from("tutor_threads").delete().eq("user_id", uid).throwOnError();
  await learn().from("lesson_progress").delete().eq("user_id", uid).throwOnError();
};
const messages = async (uid: string) => {
  const threads = (await learn().from("tutor_threads").select("id").eq("user_id", uid).throwOnError()).data!;
  if (!threads.length) return [];
  return (await learn().from("tutor_messages").select("role, content, citations").in("thread_id", threads.map((t) => t.id)).order("created_at").throwOnError()).data!;
};

test.describe.configure({ mode: "serial" });
// progress isn't under test here: block the page's server actions so no late markSection outlives the cleanup
test.beforeEach(({ page }) => page.route("**/lesson/sums", (r) => (r.request().method() === "POST" ? r.abort() : r.continue())));
test.afterAll(async () => reset(await userId("eve")));

test("asking streams the answer, then a citation chip names the source", async ({ page }) => {
  test.setTimeout(60_000);
  const eve = await userId("eve");
  await reset(eve);
  await page.setViewportSize({ width: 1280, height: 900 });
  await signIn(page, "eve");
  await page.goto("/lesson/sums");
  const tutor = page.getByRole("complementary", { name: "Tutor" });

  // empty: three suggested questions for the section
  await expect(tutor.getByRole("list", { name: "Try asking" }).getByRole("button")).toHaveCount(3);
  if (SHOTS) await tutor.screenshot({ path: `${SHOTS}/empty.png` });

  await tutor.getByLabel("Ask about this section").fill("What is a sequence?");
  await tutor.getByRole("button", { name: "Ask", exact: true }).click();
  const log = tutor.getByRole("log");
  await expect(log).toHaveAttribute("aria-busy", "true");
  await expect(tutor.getByRole("button", { name: "Stop" })).toBeVisible();
  await expect(log).toContainText("Fake answer");
  if (SHOTS) await tutor.screenshot({ path: `${SHOTS}/streaming.png` });

  const chip = log.getByRole("link", { name: /Placeholder Open Algebra/ });
  await expect(chip).toBeVisible({ timeout: 10_000 });
  await expect(chip).toHaveAttribute("href", "https://example.org/open-algebra");
  await expect(log).toHaveAttribute("aria-busy", "false");
  await expect(log).toContainText("End of fake answer.");
  await expect(log).not.toContainText("[[");
  await expect(log).not.toContainText("chunk:");
  await expect(tutor.getByRole("status")).toHaveText("The tutor answered.");
  if (SHOTS) await tutor.screenshot({ path: `${SHOTS}/answered.png` });

  await expect.poll(() => messages(eve), { timeout: 10_000 }).toHaveLength(2);
  const [q, a] = await messages(eve);
  expect(q).toMatchObject({ role: "user", content: "What is a sequence?" });
  expect(a.role).toBe("assistant");
  expect(a.content).not.toContain("[[");
  expect(a.citations).toHaveLength(1);

  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    const violations = (await new AxeBuilder({ page }).include("aside").analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(violations).toEqual([]);
  }

  // selecting reading text offers "Ask about selection", which quotes it in the ask box
  await page.evaluate(() => {
    const p = document.querySelector("#read section[data-section] .reading p")!;
    getSelection()!.selectAllChildren(p);
  });
  await page.getByRole("button", { name: "Ask about selection" }).click();
  await expect(tutor.getByText(/^About: /)).toBeVisible();
  await expect(tutor.getByLabel("Ask about this section")).toBeFocused();
});

test("Stop keeps the partial answer, marked Stopped", async ({ page }) => {
  test.setTimeout(60_000);
  const eve = await userId("eve");
  await reset(eve);
  await page.setViewportSize({ width: 1280, height: 900 });
  await signIn(page, "eve");
  await page.goto("/lesson/sums");
  const tutor = page.getByRole("complementary", { name: "Tutor" });
  await tutor.getByRole("list", { name: "Try asking" }).getByRole("button").first().click();
  const log = tutor.getByRole("log");
  await expect(log).toContainText("Fake answer");
  await tutor.getByRole("button", { name: "Stop" }).click();
  await expect(log.getByText("Stopped", { exact: true })).toBeVisible();
  await expect(log).toHaveAttribute("aria-busy", "false");
  await expect(log).not.toContainText("End of fake answer.");
  await expect(log).toContainText("Fake answer");
  if (SHOTS) await tutor.screenshot({ path: `${SHOTS}/stopped.png` });
  // the server records the partial answer as stopped
  await expect.poll(async () => (await messages(eve)).map((m) => m.role), { timeout: 10_000 }).toEqual(["user", "assistant_stopped"]);
});

test("at the tutor limit the panel says when it comes back", async ({ page }) => {
  // bea belongs to lesson.spec: beforeEach blocks the page's server actions, so this visit writes no progress
  await page.setViewportSize({ width: 1280, height: 900 });
  await signIn(page, "bea");
  await page.goto("/lesson/sums");
  const tutor = page.getByRole("complementary", { name: "Tutor" });
  await expect(tutor.getByText("Back at midnight (your time)")).toBeVisible();
  await expect(tutor.getByText("Lessons and reading still work.")).toBeVisible();
  await expect(tutor.getByLabel("Ask about this section")).toBeDisabled();
  if (SHOTS) await tutor.screenshot({ path: `${SHOTS}/limit.png` });
});

test("at 390px the tutor is a bottom sheet that drops to peek for the answer box", async ({ page }) => {
  const eve = await userId("eve");
  await reset(eve);
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page, "eve");
  await page.goto("/lesson/sums");
  const sheet = page.getByRole("region", { name: "Tutor" });
  await expect(sheet).toHaveAttribute("data-state", "peek");

  // keyboard: Ask opens it to half, then full, Escape returns to peek
  await sheet.getByRole("button", { name: "Ask" }).focus();
  await page.keyboard.press("Enter");
  await expect(sheet).toHaveAttribute("data-state", "half");
  await expect(sheet.getByLabel("Ask about this section")).toBeFocused();
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/sheet-half.png` });
  await sheet.getByRole("button", { name: "Expand tutor" }).click();
  await expect(sheet).toHaveAttribute("data-state", "full");
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveAttribute("data-state", "peek");

  // a section's Ask button opens the sheet with that section
  await page.locator("#read").getByRole("button", { name: "Ask about Adding terms" }).click();
  await expect(sheet).toHaveAttribute("data-state", "half");
  await expect(sheet.getByText(/Adding terms/).first()).toBeVisible();

  const answer = page.getByRole("region", { name: /^What is a sequence/ }).getByLabel("Your answer");
  await answer.focus();
  await expect(sheet).toHaveAttribute("data-state", "peek");
  await expect
    .poll(async () => {
      const a = (await answer.boundingBox())!;
      const s = (await sheet.boundingBox())!;
      return a.y >= 0 && a.y + a.height <= s.y;
    })
    .toBe(true);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/sheet-peek-answer.png` });
  const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
  expect(sw).toBeLessThanOrEqual(cw);
});
