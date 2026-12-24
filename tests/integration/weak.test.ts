import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it } from "vitest";
import { drawPractice, overdue } from "@/lib/practice";
import { findWeak } from "@/lib/weak";
import { localDb } from "./db";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const one = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let user: string, subject: string, pathway: string, lesson: string, assessment: string, own: SupabaseClient;
const concepts: string[] = [];
const questions: { id: string; concept_id: string }[] = [];

beforeAll(async () => {
  const email = `weak-${tag}@example.test`;
  const made = await db.auth.admin.createUser({ email, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  user = made.data.user.id;
  subject = await one("subjects", { slug: `s-${tag}`, name: "S" });
  pathway = await one("pathways", { subject_id: subject, slug: `p-${tag}`, title: "P" });
  lesson = await one("lessons", { pathway_id: pathway, slug: `l-${tag}`, position: 1, title: "L", status: "published" });
  for (const c of ["a", "b"]) {
    const concept_id = await one("concepts", { subject_id: subject, slug: `${c}-${tag}`, name: c });
    concepts.push(concept_id);
    for (let i = 0; i < 10; i++)
      questions.push({ concept_id, id: await one("exercises", { lesson_id: lesson, slug: `${c}${i}-${tag}`, concept_id, kind: "end_check", stage: "apply", format: "numeric", dimension: "application", prompt: "p", difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "1" }) });
  }
  await learn.from("lesson_progress").insert({ user_id: user, lesson_id: lesson, completed_at: "2026-12-01T00:00:00Z" }).throwOnError();
  assessment = await one("assessments", { user_id: user, lesson_id: lesson, concepts: [concepts[0]] });
  own = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await own.auth.signInWithPassword({ email, password: tag });
  if (error) throw error;
});

afterAll(async () => {
  await db.auth.admin.deleteUser(user);
  await learn.from("exercises").delete().eq("lesson_id", lesson).throwOnError();
  await learn.from("lessons").delete().eq("id", lesson).throwOnError();
  await learn.from("pathways").delete().eq("id", pathway).throwOnError();
  await learn.from("concepts").delete().in("id", concepts).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
});

const solve = (id: string, created_at: string) => learn.from("practice_answers").insert({ user_id: user, exercise_id: id, score: 1, helped: false, created_at }).throwOnError();

it("a checkpoint miss fills half of practice until two cold solves on two days", async () => {
  const idea = questions.filter((q) => q.concept_id === concepts[0]).map((q) => q.id);
  const now = new Date("2026-12-20T12:00:00Z");
  expect(await findWeak(own, user, questions, now)).toEqual(new Set());
  await learn.from("attempts").insert({ user_id: user, exercise_id: idea[0], answer: "2", status: "graded", score: 0, assessment_id: assessment, created_at: "2026-12-10T12:00:00Z" }).throwOnError();
  expect(await findWeak(own, user, questions, now)).toEqual(new Set(idea));
  const { questions: drawn } = await drawPractice(own, user, [], 10);
  expect(drawn.map((q) => q.why)).toEqual([null, "weak", null, "weak", null, "weak", null, "weak", null, "weak"]);
  await solve(idea[1], "2026-12-11T12:00:00Z");
  expect(await findWeak(own, user, questions, now)).toEqual(new Set(idea.filter((id) => id !== idea[1])));
  await solve(idea[2], "2026-12-12T12:00:00Z");
  expect(await findWeak(own, user, questions, now)).toEqual(new Set());
});

it("only reviews that are due join practice", async () => {
  const soon = new Date(Date.now() + 86_400_000).toISOString();
  await learn.from("concept_state").insert([{ user_id: user, concept_id: concepts[0], due: soon }, { user_id: user, concept_id: concepts[1], due: "2026-12-01T00:00:00Z" }]).throwOnError();
  expect(await overdue(own, user)).toEqual(new Set([concepts[1]]));
  const { questions: drawn } = await drawPractice(own, user, [], 10);
  expect(drawn.filter((q) => q.why === "due").map((q) => q.concept_id)).toEqual([concepts[1]]);
});
