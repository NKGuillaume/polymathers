import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it } from "vitest";
import { drawPractice } from "@/lib/practice";
import { localDb } from "./db";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const BATCH = 10;
const insertOne = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let user: string, subject: string, learner: SupabaseClient;
const pathways: Record<string, string> = {};
const lessons: Record<string, string> = {};
const concepts: Record<string, string> = {};

async function addLesson(name: string, pathway: string, position: number, kinds: string[]) {
  lessons[name] = await insertOne("lessons", { pathway_id: pathways[pathway], slug: `${name}-${tag}`, position, title: name, status: "published" });
  concepts[name] = await insertOne("concepts", { subject_id: subject, slug: `${name}-${tag}`, name });
  for (const kind of kinds)
    for (let i = 0; i < BATCH; i++)
      await insertOne("exercises", { lesson_id: lessons[name], slug: `${name}-${kind}${i}-${tag}`, concept_id: concepts[name], kind, stage: "recall", format: "numeric", dimension: "application", prompt: "p", difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "1" });
}
const stretchCards = async () => (await drawPractice(learner, user, [], BATCH)).questions.filter((q) => q.why === "stretch");

beforeAll(async () => {
  const email = `stretch-${tag}@example.test`;
  const made = await db.auth.admin.createUser({ email, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  user = made.data.user.id;
  subject = await insertOne("subjects", { slug: `s-${tag}`, name: "S" });
  for (const name of ["joined", "other"]) pathways[name] = await insertOne("pathways", { subject_id: subject, slug: `${name}-${tag}`, title: name });
  await addLesson("base", "joined", 1, ["check", "end_check"]);
  await addLesson("next", "joined", 2, ["check", "end_check"]);
  await addLesson("elsewhere", "other", 1, ["check"]);
  await learn.from("concept_prereqs").insert(["next", "elsewhere"].map((name) => ({ concept_id: concepts[name], prereq_id: concepts.base }))).throwOnError();
  await learn.from("enrollments").insert({ user_id: user, pathway_id: pathways.joined }).throwOnError();
  await learn.from("lesson_progress").insert({ user_id: user, lesson_id: lessons.base }).throwOnError();
  await learn.from("concept_state").insert({ user_id: user, concept_id: concepts.base, mastery: 0.8, evidence_count: 2 }).throwOnError();
  learner = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await learner.auth.signInWithPassword({ email, password: tag });
  if (error) throw error;
});

afterAll(async () => {
  await db.auth.admin.deleteUser(user);
  await learn.from("exercises").delete().in("lesson_id", Object.values(lessons)).throwOnError();
  await learn.from("lessons").delete().in("id", Object.values(lessons)).throwOnError();
  await learn.from("pathways").delete().in("id", Object.values(pathways)).throwOnError();
  await learn.from("concepts").delete().in("id", Object.values(concepts)).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
});

it("a stretch question never comes from a checkpoint", async () => {
  await learn.from("lesson_progress").update({ completed_at: "2026-12-01T00:00:00Z" }).eq("user_id", user).throwOnError();
  await learn.from("lessons").update({ title: "Checkpoint: next" }).eq("id", lessons.next).throwOnError();
  expect(await stretchCards()).toEqual([]);
  await learn.from("lessons").update({ title: "next" }).eq("id", lessons.next).throwOnError();
  await learn.from("lesson_progress").update({ completed_at: null }).eq("user_id", user).throwOnError();
});

it("a stretch question appears once the checkpoint before it is done, from a joined pathway only, and stops when its lesson starts", async () => {
  expect(await stretchCards()).toEqual([]);

  await learn.from("lesson_progress").update({ completed_at: "2026-12-01T00:00:00Z" }).eq("user_id", user).throwOnError();
  for (let run = 0; run < 5; run++) {
    const cards = await stretchCards();
    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({ concept_id: concepts.next, kind: "check", lessons: { title: "next" } });
  }

  await learn.from("lesson_progress").insert({ user_id: user, lesson_id: lessons.next }).throwOnError();
  expect(await stretchCards()).toEqual([]);
});
