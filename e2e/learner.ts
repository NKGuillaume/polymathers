import { expect, type Locator, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";

let db: ReturnType<typeof localDb> | undefined;
export const learn = () => (db ??= localDb()).schema("learn");

export const userId = async (username: string) =>
  (await learn().from("profiles").select("user_id").eq("username", username).single().throwOnError()).data!.user_id as string;

export async function cleanupLearner(uid: string) {
  for (const t of ["attempts", "practice_answers", "assessments", "concept_state", "lesson_progress", "enrollments"])
    await learn().from(t).delete().eq("user_id", uid).throwOnError();
}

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

export async function finishLesson(page: Page, onScreen = async () => {}, answer: (page: Page) => Promise<void> = solve) {
  const go = page.getByRole("button", { name: "Continue", exact: true });
  const check = page.getByRole("button", { name: "Check", exact: true });
  const recap = page.getByRole("button", { name: "Start the checkpoint" });
  for (let n = 0; n < 20; n++) {
    await expect(go.or(check).or(recap)).toBeVisible();
    await onScreen();
    if (await recap.count()) return;
    if (await check.count()) await answer(page);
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
    const want = ["Add 3 and 4 to get 7", "Add 1 and 2 to get 3", "Add both to get 10"];
    for (const [i, w] of want.entries())
      for (let k = 0; k < 3 && !(await task.getByRole("listitem").nth(i).innerText()).includes(w); k++) await tap(`Move up: ${w}`);
  } else
    for (const [t, bin] of [["4, 5, 6", "Sequence"], ["4 + 5 + 6", "Series"], ["7 + 8", "Series"]]) {
      await tap(t);
      await tap(`Put it in ${bin}`);
    }
}

const SEARCH_PROGRAM = ["def search(nums, target):", "low, high = 0, len(nums) - 1", "while low <= high:", "mid = (low + high) // 2", "if nums[mid] == target: return mid", "if nums[mid] < target: low = mid + 1", "else: high = mid - 1"];
const HALVING_GROUPS = [["Open a phone book in the middle", "Throws away half of what is left"], ["Read a list from the top", "Walks through the items in order"], ["Take one card off a pile", "Removes a single card each step"]];

export async function solveHalveIt(page: Page) {
  const tap = (name: string) => page.getByRole("button", { name, exact: true }).click();
  if (await page.getByText("Which first guess is best?").count()) await page.getByRole("radio", { name: "50", exact: true }).check({ force: true });
  else if (await page.getByText("Does the step halve what is left?").count())
    for (const [step, group] of HALVING_GROUPS) {
      await tap(step);
      await tap(`Put it in ${group}`);
    }
  else if (await page.getByText("Follow the search for 7").count()) for (const piece of ["5", "right"]) await tap(piece);
  else for (const line of SEARCH_PROGRAM) await tap(`Add: ${line}`);
}
