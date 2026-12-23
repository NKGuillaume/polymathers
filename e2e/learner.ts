import { expect, type Locator, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

let db: ReturnType<typeof localDb> | undefined;
export const learn = () => (db ??= localDb()).schema("learn"); // one client: localDb() asks the CLI for keys each time

export const userId = async (username: string) =>
  (await learn().from("profiles").select("user_id").eq("username", username).single().throwOnError()).data!.user_id as string;

/** Deletes a learner's rows on fixture lessons: left behind, they would block publishing content/ again (orphan check). */
export async function cleanupLearner(uid: string) {
  for (const t of ["attempts", "assessments", "concept_state", "tutor_threads", "lesson_progress", "enrollments"])
    await learn().from(t).delete().eq("user_id", uid).throwOnError();
}

/** Answers an open recall or review to its end: the right option or number, and any text for a written answer. */
export async function finishRecall(page: Page, right: { choice: RegExp; number: string }) {
  const check = page.getByRole("button", { name: "Check", exact: true });
  const onward = page.getByRole("button", { name: /^(Next question|See your result)$/ });
  for (let n = 1; n <= 10; n++) {
    await expect(page.getByText(`Question ${n}`)).toBeVisible();
    if (await page.getByRole("radio").count()) await page.getByRole("radio", { name: right.choice }).check({ force: true });
    else if (await page.getByRole("textbox").evaluate((e) => e.tagName === "TEXTAREA")) await page.getByRole("textbox").fill("The sum of the terms");
    else await page.getByRole("textbox").fill(right.number);
    await check.click();
    await expect(onward).toBeVisible();
    const last = (await onward.innerText()) === "See your result";
    await onward.click();
    if (last) return;
  }
  throw new Error("the recall never ended");
}

/** Works through the fixture lesson "sums" to its recap, answering every task correctly with clicks alone. */
export async function finishLesson(page: Page, onScreen = async () => {}) {
  const go = page.getByRole("button", { name: "Continue", exact: true });
  const check = page.getByRole("button", { name: "Check", exact: true });
  for (let n = 0; n < 20; n++) {
    await expect(go.or(check).or(page.getByRole("heading", { name: "Today you learned" }))).toBeVisible();
    await onScreen();
    if (await page.getByRole("heading", { name: "Today you learned" }).count()) return;
    if (await check.count()) await solve(page);
    if (await check.count()) await check.click();
    await go.click();
  }
  throw new Error("the lesson never ended");
}

export async function solve(page: Page | Locator) {
  const tap = (name: string) => page.getByRole("button", { name, exact: true }).click();
  const task = page.getByRole("group").first();
  const prompt = (await task.getAttribute("aria-labelledby"))!;
  const q = await page.locator(`[id="${prompt}"]`).innerText();
  if (/what a sequence is/.test(q)) for (const t of ["list", "order"]) await tap(t);
  else if (/count up by two/.test(q)) {
    await page.getByRole("button", { name: /Second: 5/ }).click();
    await tap("Second: 4");
  }
  else if (/in order/.test(q)) {
    const want = ["Start with 1", "Add 2 to get 3", "Add 3 to get 6"];
    for (const [i, w] of want.entries())
      for (let k = 0; k < 3 && !(await task.getByRole("listitem").nth(i).innerText()).includes(w); k++) await tap(`Move up: ${w}`);
  } else
    for (const [t, bin] of [["4, 5, 6", "Sequence"], ["4 + 5 + 6", "Series"], ["7 + 8", "Series"]]) {
      await tap(t);
      await tap(`Put it in ${bin}`);
    }
}
