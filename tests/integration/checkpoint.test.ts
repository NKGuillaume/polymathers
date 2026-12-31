import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, expect, it } from "vitest";
import { start, turn } from "@/lib/assess/session";
import { localDb } from "./db";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const insertOne = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let user: string, subject: string, pathway: string, needed: string;
const ideas: Record<string, string> = {};
const lessons: Record<string, string> = {};

const addQuestion = (lesson: string, concept: string, stage: string, name = lesson) =>
  insertOne("exercises", { lesson_id: lessons[lesson], slug: `${name}-${tag}--${concept}-${stage}`, concept_id: ideas[concept] ?? needed, kind: "end_check", stage, format: "numeric", dimension: "application", prompt: "p", difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "1" });

async function askedUntilDone(lessonId: string | null, score: number): Promise<string[]> {
  const session = await start(db, user, lessonId, Object.values(ideas));
  const asked: string[] = [];
  for (;;) {
    const { next } = await turn(db, user, session);
    if (!next) break;
    asked.push(next.question.slug.split(`-${tag}`)[0]);
    await learn.from("attempts").insert({ user_id: user, exercise_id: next.question.id, answer: "2", status: "graded", score, assessment_id: session.id }).throwOnError();
  }
  await learn.from("attempts").delete().eq("user_id", user).throwOnError();
  await learn.from("assessments").delete().eq("id", session.id).throwOnError();
  return asked;
}

beforeAll(async () => {
  const made = await db.auth.admin.createUser({ email: `checkpoint-${tag}@example.test`, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  user = made.data.user.id;
  subject = await insertOne("subjects", { slug: `s-${tag}`, name: "S" });
  pathway = await insertOne("pathways", { subject_id: subject, slug: `p-${tag}`, title: "p" });
  needed = await insertOne("concepts", { subject_id: subject, slug: `needed-${tag}`, name: "needed" });
  for (const name of ["adding", "sorting"]) ideas[name] = await insertOne("concepts", { subject_id: subject, slug: `${name}-${tag}`, name });
  await learn.from("concept_prereqs").insert(Object.values(ideas).map((concept_id) => ({ concept_id, prereq_id: needed }))).throwOnError();
  lessons.taught = await insertOne("lessons", { pathway_id: pathway, slug: `taught-${tag}`, position: 1, title: "Taught", status: "published" });
  lessons.checkpoint = await insertOne("lessons", { pathway_id: pathway, slug: `checkpoint-${tag}`, position: 2, title: "Checkpoint: both ideas", status: "published" });
  lessons.afterwards = await insertOne("lessons", { pathway_id: pathway, slug: `afterwards-${tag}`, position: 3, title: "Afterwards", status: "published" });
  for (const stage of ["recall", "apply", "distinguish", "transfer", "connect"]) for (const concept of [...Object.keys(ideas), "needed"]) await addQuestion("taught", concept, stage);
  for (const stage of ["apply", "distinguish", "transfer"]) await addQuestion("checkpoint", "adding", stage);
  await learn.from("enrollments").insert({ user_id: user, pathway_id: pathway }).throwOnError();
});

afterAll(async () => {
  await db.auth.admin.deleteUser(user);
  await learn.from("exercises").delete().in("lesson_id", Object.values(lessons)).throwOnError();
  await learn.from("lessons").delete().in("id", Object.values(lessons)).throwOnError();
  await learn.from("pathways").delete().eq("id", pathway).throwOnError();
  await learn.from("concept_prereqs").delete().eq("prereq_id", needed).throwOnError();
  await learn.from("concepts").delete().in("id", [...Object.values(ideas), needed]).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
});

it("a checkpoint with a gap in its own questions still asks about every idea, so nobody waits for ever", async () => {
  expect(await askedUntilDone(lessons.checkpoint, 1)).toContain("taught");
});

it("a checkpoint asks only its own questions, all right or all missed", async () => {
  for (const stage of ["apply", "distinguish", "transfer"]) await addQuestion("checkpoint", "sorting", stage);
  for (const score of [1, 0]) {
    const asked = await askedUntilDone(lessons.checkpoint, score);
    expect(asked.length).toBeGreaterThanOrEqual(2);
    expect(new Set(asked)).toEqual(new Set(["checkpoint"]));
  }
});

it("lessons and reviews never ask a checkpoint's questions, or they would be old by the time a learner gets there", async () => {
  for (const place of [lessons.taught, lessons.afterwards, null]) for (const score of [1, 0]) expect(new Set(await askedUntilDone(place, score))).toEqual(new Set(["taught"]));
});
