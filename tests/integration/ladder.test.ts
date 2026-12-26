import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it } from "vitest";
import { start, turn } from "@/lib/assess/session";
import { canTestOut } from "@/lib/assess/test-out";
import { localDb } from "./db";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const one = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let user: string, subject: string, concept: string;
const lessons: string[] = [];
const exercise: Record<string, string> = {};
const pathways: string[] = [];

beforeAll(async () => {
  const email = `ladder-${tag}@example.test`;
  const made = await db.auth.admin.createUser({ email, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  user = made.data.user.id;
  subject = await one("subjects", { slug: `s-${tag}`, name: "S" });
  concept = await one("concepts", { subject_id: subject, slug: `c-${tag}`, name: "C" });
  for (const p of ["one", "two"]) {
    pathways.push(await one("pathways", { subject_id: subject, slug: `${p}-${tag}`, title: p }));
    const lesson = await one("lessons", { pathway_id: pathways.at(-1), slug: `${p}-${tag}`, position: 1, title: p, status: "published" });
    lessons.push(lesson);
    await learn.from("lesson_concepts").insert({ lesson_id: lesson, concept_id: concept }).throwOnError();
    for (const stage of ["recall", "apply", "distinguish", "transfer", "connect"])
      exercise[`${p}-${stage}`] = await one("exercises", {
        lesson_id: lesson, slug: `${p}-${tag}--${stage}`, concept_id: concept, kind: "end_check", stage, format: "numeric", dimension: "application", prompt: stage, difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "1",
      });
  }
  await learn.from("enrollments").insert(pathways.map((pathway_id) => ({ user_id: user, pathway_id }))).throwOnError();
});

afterAll(async () => {
  await db.auth.admin.deleteUser(user);
  await learn.from("exercises").delete().in("lesson_id", lessons).throwOnError();
  await learn.from("lesson_concepts").delete().in("lesson_id", lessons).throwOnError();
  await learn.from("lessons").delete().in("id", lessons).throwOnError();
  await learn.from("pathways").delete().in("id", pathways).throwOnError();
  await learn.from("concepts").delete().eq("id", concept).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
});

async function meet(lesson: string | null, answers: [string, number][]) {
  const a = await start(db, user, lesson, [concept]);
  for (const [i, [key, score]] of answers.entries())
    await learn.from("attempts").insert({ user_id: user, exercise_id: exercise[key], answer: "1", status: "graded", score, assessment_id: a.id, created_at: new Date(Date.now() - 1000 + i).toISOString() }).throwOnError();
  await learn.from("assessments").update({ finished_at: new Date().toISOString() }).eq("id", a.id).throwOnError();
}
const asked = async (lesson: string | null) => {
  const a = await start(db, user, lesson, [concept]);
  const own = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await own.auth.signInWithPassword({ email: `ladder-${tag}@example.test`, password: tag });
  if (error) throw error;
  const [admin, mine] = [await turn(db, user, a), await turn(own, user, a)];
  const { material: loaded, ...minePicked } = mine;
  const { material, ...adminPicked } = admin;
  expect(minePicked).toEqual(adminPicked);
  expect(await turn(db, user, a, loaded)).toMatchObject(adminPicked);
  expect(loaded.wanted).toEqual(material.wanted);
  await learn.from("assessments").delete().eq("id", a.id).throwOnError();
  return admin.next!.question.slug.replace(`-${tag}--`, " ");
};

it("what a learner showed in one pathway decides where the next pathway starts", async () => {
  expect(await asked(lessons[1])).toBe("two recall");
  await meet(lessons[0], [["one-recall", 1], ["one-apply", 1]]);
  expect(await asked(lessons[1])).toBe("two distinguish");
  await meet(lessons[1], [["two-distinguish", 0], ["two-apply", 0]]);
  expect(await asked(lessons[0])).toBe("one recall");
  await meet(null, [["one-transfer", 1]]);
  expect(await asked(null)).toMatch(/ connect$/);
});

it("a test-out is offered once, needs both harder kinds of question, and turns into the checkpoint when the lesson ends first", async () => {
  await learn.from("attempts").delete().eq("user_id", user).throwOnError();
  await learn.from("assessments").delete().eq("user_id", user).throwOnError();
  const lesson = lessons[0];
  expect(await canTestOut(db, user, lesson)).toBe(true);
  await learn.from("exercises").update({ format: "text" }).eq("id", exercise["one-transfer"]).throwOnError();
  expect(await canTestOut(db, user, lesson)).toBe(false);
  await learn.from("exercises").update({ format: "numeric" }).eq("id", exercise["one-transfer"]).throwOnError();

  const a = await start(db, user, lesson, [concept], true);
  expect((await turn(db, user, a)).next!.question.slug).toBe(`one-${tag}--distinguish`);
  expect(await canTestOut(db, user, lesson)).toBe(false);
  const checkpoint = await start(db, user, lesson, [concept]);
  expect(checkpoint).toMatchObject({ id: a.id, test_out: false });
  expect((await turn(db, user, checkpoint)).next!.question.slug).toBe(`one-${tag}--recall`);
});
