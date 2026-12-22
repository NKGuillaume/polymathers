import { expect, type Page } from "@playwright/test";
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
