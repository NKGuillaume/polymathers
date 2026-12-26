import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { localDb } from "../tests/integration/db";
import { cleanupLearner, learn } from "./learner";

const tag = randomUUID().slice(0, 8);
const password = randomUUID();
const RIGHT = "7";
const WRONG = "1";
const lesson = `known-${tag}`;
let subject: string, pathway: string, lessonId: string;
const concepts: string[] = [];
const learners: string[] = [];

const one = async (table: string, row: object) => (await learn().from(table).insert(row).select("id").single().throwOnError()).data!.id as string;

test.beforeAll(async () => {
  subject = await one("subjects", { slug: `s-${tag}`, name: "Counting" });
  pathway = await one("pathways", { subject_id: subject, slug: `p-${tag}`, title: "Counting well" });
  for (const name of ["Halves", "Doubles"]) concepts.push(await one("concepts", { subject_id: subject, slug: `${name.toLowerCase()}-${tag}`, name }));
  lessonId = await one("lessons", {
    pathway_id: pathway, slug: lesson, position: 1, title: "Halves and doubles", status: "published",
    sections: [{ key: "first", title: "Halves", markdown: "Half of 14 is 7.", concept: `halves-${tag}` }, { key: "second", title: "Doubles", markdown: "Double 7 is 14.", concept: `doubles-${tag}` }],
  });
  for (const concept_id of concepts) {
    await learn().from("lesson_concepts").insert({ lesson_id: lessonId, concept_id }).throwOnError();
    for (const stage of ["recall", "apply", "distinguish", "transfer"])
      await one("exercises", { lesson_id: lessonId, slug: `${lesson}--${concepts.length}-${stage}-${concept_id.slice(0, 8)}`, concept_id, kind: "end_check", stage, format: "numeric", dimension: "application", prompt: `Type the number seven (${stage})`, difficulty: 2, answer_key: { value: 7, tolerance: 0 }, reference_answer: "7" });
  }
});

test.afterAll(async () => {
  for (const id of learners) {
    await cleanupLearner(id);
    await localDb().auth.admin.deleteUser(id);
  }
  await learn().from("exercises").delete().eq("lesson_id", lessonId).throwOnError();
  await learn().from("lesson_concepts").delete().eq("lesson_id", lessonId).throwOnError();
  await learn().from("lessons").delete().eq("id", lessonId).throwOnError();
  await learn().from("pathways").delete().eq("id", pathway).throwOnError();
  await learn().from("concepts").delete().in("id", concepts).throwOnError();
  await learn().from("subjects").delete().eq("id", subject).throwOnError();
});

async function openLesson(page: Page, name: string) {
  const email = `${name}-${tag}@example.test`;
  const { data, error } = await localDb().auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  learners.push(data.user.id);
  await learn().from("profiles").insert({ user_id: data.user.id, username: `${name}${tag}`, timezone: "UTC", verified_human: true }).throwOnError();
  await learn().from("enrollments").insert({ user_id: data.user.id, pathway_id: pathway }).throwOnError();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/sign-in");
  await page.getByLabel("Email or username").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL((u) => u.pathname !== "/sign-in");
  await page.goto(`/lesson/${lesson}`);
  return data.user.id;
}

async function answer(page: Page, n: number, value: string) {
  await expect(page.getByText(`Question ${n}`)).toBeVisible();
  await page.getByRole("textbox").fill(value);
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await page.getByRole("button", { name: /^(Next question|See your result)$/ }).click();
}

async function sound(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    expect((await new AxeBuilder({ page }).analyze()).violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  }
  if (process.env.PLAY_OUT) await page.screenshot({ path: `${process.env.PLAY_OUT}/${test.info().title.slice(0, 12).replace(/\W/g, "-")}-${Date.now()}.png`, fullPage: true });
}

test("passing every question finishes the lesson, and the pathway shows the level", async ({ page }) => {
  test.setTimeout(90_000);
  await openLesson(page, "knows");
  await sound(page);
  await page.getByRole("link", { name: "I know this already" }).click();
  await expect(page.getByRole("heading", { name: "Show that you know it" })).toBeVisible();
  await sound(page);
  await page.getByRole("button", { name: "Start" }).click();
  for (const n of [1, 2, 3, 4]) await answer(page, n, RIGHT);
  await expect(page.getByRole("heading", { name: "Pathway complete" })).toBeVisible();
  await page.goto(`/pathways/p-${tag}`);
  await expect(page.getByRole("link", { name: /Halves and doubles.*Done, your level: (Solid|Mastered)/ })).toBeVisible();
  await sound(page);
  await page.goto(`/lesson/${lesson}`);
  await expect(page.getByRole("button", { name: "Continue", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "I know this already" })).toHaveCount(0);
});

test("a miss ends the try, sends the learner to the lesson, and is offered only once", async ({ page }) => {
  test.setTimeout(90_000);
  const id = await openLesson(page, "misses");
  await page.getByRole("link", { name: "I know this already" }).click();
  await page.getByRole("button", { name: "Start" }).click();
  await answer(page, 1, WRONG);
  await expect(page.getByRole("heading", { name: "Take the lesson" })).toBeVisible();
  await expect(page.getByText("Not checked yet")).toBeVisible();
  await expect(page.getByText("Read it again")).toHaveCount(0);
  await sound(page);
  const saved = async (table: string) => (await learn().from(table).select("*").eq("user_id", id).throwOnError()).data!;
  expect(await saved("concept_state")).toEqual([]);
  expect((await saved("lesson_progress")).filter((p) => p.completed_at)).toEqual([]);
  await page.getByRole("link", { name: "Start the lesson" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("link", { name: "I know this already" })).toHaveCount(0);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Start the checkpoint" }).click();
  await expect(page.getByText(/\(recall\)/)).toBeVisible();
});
