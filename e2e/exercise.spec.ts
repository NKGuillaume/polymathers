import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { cleanupLearner, finishRecall, learn, userId } from "./learner";

const PASSWORD = process.env.E2E_PASSWORD!;
const SHOTS = process.env.E2E_SHOTS;

async function signIn(page: Page, identifier: string) {
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(identifier);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
}

const enrol = async (uid: string) => {
  const pw = (await learn().from("pathways").select("id").eq("slug", "series-basics").single().throwOnError()).data!;
  await learn().from("enrollments").upsert({ user_id: uid, pathway_id: pw.id }).throwOnError();
};
const attempts = async (uid: string) =>
  (await learn().from("attempts").select("status, answer").eq("user_id", uid).throwOnError()).data!;
const box = (page: Page, prompt: RegExp) => page.getByRole("region", { name: prompt });

test("draft survives a reload, grading shows criteria, and the recall completes the lesson", async ({ page }) => {
  test.setTimeout(150_000); // three gradings plus reloads on a dev server, beside the other spec files
  const cyd = await userId("cyd"); // its own learner: pathways.spec resets ada, lesson.spec resets bea
  await cleanupLearner(cyd);
  await enrol(cyd);
  try {
    await page.setViewportSize({ width: 1280, height: 900 });
    await signIn(page, "cyd");
    await page.goto("/lesson/sums");

    const c1 = box(page, /^What is a sequence/);
    const submit = c1.getByRole("button", { name: "Submit" });
    await expect(submit).toHaveAttribute("aria-disabled", "true");
    await expect(c1.getByText("Write an answer first")).toBeVisible();

    const answer = c1.getByLabel("Your answer");
    await answer.fill("A list of numbers in order");
    await expect(c1.getByText("26 / 4000")).toBeVisible();
    await expect(submit).toHaveAttribute("aria-disabled", "false");

    // a reload (or an expired session) keeps the draft
    await expect.poll(() => page.evaluate(() => localStorage.getItem("draft:sums--c1"))).toBe("A list of numbers in order");
    await page.reload();
    await expect(box(page, /^What is a sequence/).getByLabel("Your answer")).toHaveValue("A list of numbers in order");

    if (SHOTS) await c1.screenshot({ path: `${SHOTS}/typing.png` });
    await submit.click();
    const result = c1.getByRole("status");
    await expect(result).toContainText("Ordered");
    await expect(result).toContainText("Numbers");
    await expect(result).toContainText("Fake feedback");
    await expect(result).toContainText("80%");
    if (SHOTS) await c1.screenshot({ path: `${SHOTS}/graded.png` });
    expect(await page.evaluate(() => localStorage.getItem("draft:sums--c1"))).toBeNull();
    expect(await attempts(cyd)).toEqual([{ status: "graded", answer: "A list of numbers in order" }]);

    for (const colorScheme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme });
      const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(violations).toEqual([]);
    }

    // the graded state and the answer it graded are still there after a reload
    await page.reload();
    await expect(box(page, /^What is a sequence/).getByRole("status")).toContainText("Fake feedback");
    await expect(box(page, /^What is a sequence/).getByLabel("Your answer")).toHaveValue("A list of numbers in order");

    // end checks are not on the lesson page: they belong to the recall, which finishes the lesson
    await expect(box(page, /^Explain what a series is/)).toHaveCount(0);
    await page.getByRole("link", { name: "Start the recall" }).click();
    await page.getByRole("button", { name: "Start", exact: true }).click();
    await finishRecall(page, { choice: /1 \+ 2 \+ 3/, number: "12" });
    await expect(page.getByRole("heading", { name: "Lesson complete", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Next: Averages" })).toBeVisible();
    for (const colorScheme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme });
      const violations = (await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(violations).toEqual([]);
    }
    await page.goto("/pathways/series-basics");
    await expect(page.getByText("1 of 2 lessons", { exact: true })).toBeVisible();
  } finally {
    await cleanupLearner(cyd);
  }
});

test("at the grading limit the answer is saved pending; a failed send keeps the answer", async ({ page }) => {
  test.setTimeout(90_000); // a refused send, two gradings and a reload on a dev server
  const dee = await userId("dee"); // seeded at the daily limit, like bea; its own learner so lesson.spec's bea progress is never touched
  await cleanupLearner(dee);
  await enrol(dee);
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await signIn(page, "dee");
    await page.goto("/lesson/sums");
    const c1 = box(page, /^What is a sequence/);
    await c1.getByLabel("Your answer").fill("Numbers in a row");

    // the request never reaches the server: "Not sent · Retry", answer kept, nothing saved
    await page.route("**/lesson/sums", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
    await c1.getByRole("button", { name: "Submit" }).click();
    await expect(c1.getByText("Not sent")).toBeVisible();
    await expect(c1.getByLabel("Your answer")).toHaveValue("Numbers in a row");
    if (SHOTS) await c1.screenshot({ path: `${SHOTS}/not-sent.png` });
    expect(await attempts(dee)).toEqual([]);
    await page.unroute("**/lesson/sums");

    await c1.getByRole("button", { name: "Retry" }).click();
    await expect(c1.getByText("Saved · grading delayed")).toBeVisible();
    await expect(c1.getByRole("button", { name: "Retry" })).toBeVisible();
    if (SHOTS) await c1.screenshot({ path: `${SHOTS}/pending.png` });
    expect(await attempts(dee)).toEqual([{ status: "pending", answer: "Numbers in a row" }]);

    // Retry grades the saved attempt again (still at the limit), without a second attempt
    await c1.getByRole("button", { name: "Retry" }).click();
    await expect(c1.getByText("Saved · grading delayed")).toBeVisible();
    expect(await attempts(dee)).toHaveLength(1);

    // the pending state and its answer survive a reload
    await page.reload();
    await expect(box(page, /^What is a sequence/).getByText("Saved · grading delayed")).toBeVisible();
    await expect(box(page, /^What is a sequence/).getByLabel("Your answer")).toHaveValue("Numbers in a row");

    // after an edit, Retry sends the text on screen, not the saved one
    await c1.getByLabel("Your answer").fill("Numbers in a row, in order");
    await c1.getByRole("button", { name: "Retry" }).click();
    await expect.poll(async () => (await attempts(dee)).map((a) => a.answer).sort()).toEqual(["Numbers in a row", "Numbers in a row, in order"]);
    await expect(c1.getByText("Saved · grading delayed")).toBeVisible();
    const { sw, cw } = await page.evaluate(() => ({ sw: document.scrollingElement!.scrollWidth, cw: document.scrollingElement!.clientWidth }));
    expect(sw).toBeLessThanOrEqual(cw);
  } finally {
    await cleanupLearner(dee);
  }
});
