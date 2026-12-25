import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it } from "vitest";
import { dueConcepts, REVIEW_MAX, start, turn } from "@/lib/assess/session";
import { localDb } from "./db";

const admin = localDb();
const learn = admin.schema("learn");
const tag = randomUUID().slice(0, 8);
const email = `missing-${tag}@example.test`;
const HOUR_MS = 3_600_000;
const insertOne = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let userId: string, subjectId: string, pathwayId: string, lessonId: string, learner: SupabaseClient;
const conceptIds: string[] = [];

const addConcept = async (name: string) => {
  const conceptId = await insertOne("concepts", { subject_id: subjectId, slug: `${name}-${tag}`, name });
  conceptIds.push(conceptId);
  return conceptId;
};
const addQuestion = (conceptId: string, name: string) =>
  insertOne("exercises", {
    lesson_id: lessonId, slug: `${name}-${tag}`, concept_id: conceptId, kind: "end_check", stage: "apply", format: "numeric", dimension: "application", prompt: name, difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "1",
  });
const makeDue = (conceptId: string, hoursLate: number) =>
  learn.from("concept_state").insert({ user_id: userId, concept_id: conceptId, due: new Date(Date.now() - hoursLate * HOUR_MS).toISOString() }).throwOnError();
const answer = (exerciseId: string, assessmentId: string) =>
  learn.from("attempts").insert({ user_id: userId, exercise_id: exerciseId, answer: "1", status: "graded", score: 1, assessment_id: assessmentId }).throwOnError();

beforeAll(async () => {
  const made = await admin.auth.admin.createUser({ email, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  userId = made.data.user.id;
  subjectId = await insertOne("subjects", { slug: `missing-${tag}`, name: "Missing" });
  pathwayId = await insertOne("pathways", { subject_id: subjectId, slug: `missing-${tag}`, title: "Missing" });
  lessonId = await insertOne("lessons", { pathway_id: pathwayId, slug: `missing-${tag}`, position: 1, title: "Missing", status: "published" });
  await learn.from("enrollments").insert({ user_id: userId, pathway_id: pathwayId }).throwOnError();
  learner = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await learner.auth.signInWithPassword({ email, password: tag });
  if (error) throw error;
});

afterAll(async () => {
  await admin.auth.admin.deleteUser(userId);
  await learn.from("exercises").delete().eq("lesson_id", lessonId).throwOnError();
  await learn.from("lessons").delete().eq("id", lessonId).throwOnError();
  await learn.from("pathways").delete().eq("id", pathwayId).throwOnError();
  await learn.from("concepts").delete().in("id", conceptIds).throwOnError();
  await learn.from("subjects").delete().eq("id", subjectId).throwOnError();
});

it("an open review carries on when one of its ideas and a connected idea are removed", async () => {
  const [removed, kept, connected] = [await addConcept("removed"), await addConcept("kept"), await addConcept("connected")];
  const keptQuestion = await addQuestion(kept, "kept");
  await learn.from("concept_prereqs").insert([{ concept_id: kept, prereq_id: connected }, { concept_id: removed, prereq_id: kept }]).throwOnError();
  const review = await start(admin, userId, null, [removed, kept]);
  await learn.from("concepts").delete().in("id", [removed, connected]).throwOnError();

  expect((await turn(learner, userId, review)).next?.question.id).toBe(keptQuestion);
  await answer(keptQuestion, review.id);
  const finished = await turn(learner, userId, review);
  expect(finished.next).toBeNull();
  expect(finished.outcome.concepts).toEqual({ [removed]: "unknown", [kept]: "secure" });
  await learn.from("assessments").delete().eq("id", review.id).throwOnError();
});

it("renamed ideas with no questions left are not due, so they cannot crowd out the ideas that can be asked", async () => {
  const askable = await addConcept("askable");
  await addQuestion(askable, "askable");
  await makeDue(askable, 1);
  for (let position = 1; position <= REVIEW_MAX; position++) await makeDue(await addConcept(`old-name-${position}`), 1 + position);

  const due = await dueConcepts(learner, userId);
  expect(due.concepts).toEqual([askable]);
  expect(due.dueCount).toBe(1);
});
