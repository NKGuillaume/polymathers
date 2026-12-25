import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, expect, it } from "vitest";
import { start, turn } from "@/lib/assess/session";
import { localDb } from "./db";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const one = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let user: string, subject: string;
const concept: Record<string, string> = {};
const pathway: Record<string, string> = {};
const lesson: Record<string, string> = {};
const question: Record<string, string> = {};

beforeAll(async () => {
  const made = await db.auth.admin.createUser({ email: `earlier-${tag}@example.test`, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  user = made.data.user.id;
  subject = await one("subjects", { slug: `s-${tag}`, name: "S" });
  for (const name of ["earlier", "later"]) {
    concept[name] = await one("concepts", { subject_id: subject, slug: `${name}-${tag}`, name });
    pathway[name] = await one("pathways", { subject_id: subject, slug: `${name}-${tag}`, title: name });
    lesson[name] = await one("lessons", { pathway_id: pathway[name], slug: `${name}-${tag}`, position: 1, title: name, status: "published" });
    await learn.from("lesson_concepts").insert({ lesson_id: lesson[name], concept_id: concept[name] }).throwOnError();
    for (const stage of ["recall", "apply"])
      question[`${name}-${stage}`] = await one("exercises", {
        lesson_id: lesson[name], slug: `${name}-${tag}--${stage}`, concept_id: concept[name], kind: "end_check", stage, format: "numeric", dimension: "application", prompt: stage, difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "1",
      });
  }
  await learn.from("concept_prereqs").insert({ concept_id: concept.later, prereq_id: concept.earlier }).throwOnError();
  await learn.from("enrollments").insert({ user_id: user, pathway_id: pathway.later }).throwOnError();
});

afterAll(async () => {
  await db.auth.admin.deleteUser(user);
  await learn.from("exercises").delete().in("lesson_id", Object.values(lesson)).throwOnError();
  await learn.from("lesson_concepts").delete().in("lesson_id", Object.values(lesson)).throwOnError();
  await learn.from("lessons").delete().in("id", Object.values(lesson)).throwOnError();
  await learn.from("pathways").delete().in("id", Object.values(pathway)).throwOnError();
  await learn.from("concept_prereqs").delete().eq("concept_id", concept.later).throwOnError();
  await learn.from("concepts").delete().in("id", Object.values(concept)).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
});

it("two misses lead back to an earlier idea from another pathway, once its lesson is finished", async () => {
  const checkpoint = await start(db, user, lesson.later, [concept.later]);
  for (const stage of ["recall", "apply"])
    await learn.from("attempts").insert({ user_id: user, exercise_id: question[`later-${stage}`], answer: "2", status: "graded", score: 0, assessment_id: checkpoint.id }).throwOnError();
  const asked = async () => {
    const { next } = await turn(db, user, checkpoint);
    return next && [next.question.id, next.reason];
  };
  expect(await asked()).toBeNull();

  await learn.from("lesson_progress").insert({ user_id: user, lesson_id: lesson.earlier, section_reached: "start" }).throwOnError();
  await learn.from("enrollments").insert({ user_id: user, pathway_id: pathway.earlier }).throwOnError();
  expect(await asked()).toBeNull();

  await learn.from("lesson_progress").update({ completed_at: new Date().toISOString() }).eq("user_id", user).eq("lesson_id", lesson.earlier).throwOnError();
  expect(await asked()).toEqual([question["earlier-recall"], "prerequisite"]);

  await learn.from("enrollments").delete().eq("user_id", user).eq("pathway_id", pathway.earlier).throwOnError();
  expect(await asked()).toBeNull();
});
