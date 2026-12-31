import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { TYPED } from "@/lib/content/task";
import { localDb } from "./db";
import { enrolledLearner } from "./new-learner";

const signedIn: { client: SupabaseClient | null } = { client: null };
vi.mock("next/server", () => ({ after: () => {} }));
vi.mock("next/navigation", () => ({ redirect: () => { throw new Error("redirect"); } }));
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => signedIn.client }));

const db = localDb();
const learn = db.schema("learn");
const LESSON = "halve-it";
const CASE = `${LESSON}--a1--other`;
const SITTING_HOURS = 12;
const DONT_KNOW = "I don't know yet";
let learner: string;

const actions = () => import("@/app/(app)/assess-actions");
const record = () => ({ answerId: randomUUID(), milliseconds: 5 });
const answer = async (key: string, raw: string) => (await actions()).answerTask(`${LESSON}--${key}`, raw, record());
const row = async (slug: string) => (await learn.from("exercises").select("*").eq("slug", slug).single().throwOnError()).data!;
const rightAnswer = async (key: string) => {
  const { answer_key, format } = await row(`${LESSON}--${key}`);
  return format === "choice" ? answer_key.correct : JSON.stringify(answer_key.solution);
};
const state = async (concept: string) =>
  (await learn.from("concept_state").select("mastery, evidence_count, due, card, concepts!inner(slug)").eq("user_id", learner).eq("concepts.slug", concept).maybeSingle().throwOnError()).data;
const newestAttempt = async () =>
  (await learn.from("attempts").select("status, score, round, helped, model, graded_at").eq("user_id", learner).order("created_at", { ascending: false }).limit(1).single().throwOnError()).data!;
const nextSitting = async () => {
  const { data } = await learn.from("attempts").select("id, created_at").eq("user_id", learner).throwOnError();
  for (const { id, created_at } of data!) await learn.from("attempts").update({ created_at: new Date(Date.parse(created_at) - (SITTING_HOURS + 1) * 3_600_000).toISOString() }).eq("id", id).throwOnError();
};

beforeAll(async () => {
  const made = await enrolledLearner(db, LESSON);
  learner = made.id;
  signedIn.client = made.client;
  const { lesson_id, concept_id, kind, dimension, format, prompt, options, answer_key, reference_answer, difficulty } = await row(`${LESSON}--a1`);
  await learn.from("exercises").upsert({ lesson_id, concept_id, kind, dimension, format, prompt, options, answer_key, reference_answer, difficulty, slug: CASE }, { onConflict: "slug" }).throwOnError();
});
afterAll(async () => {
  await db.auth.admin.deleteUser(learner);
  await learn.from("exercises").delete().eq("slug", CASE).throwOnError();
});

it("a miss counts once, and neither the same question again nor a case moves the level or the review", async () => {
  await answer("a1", DONT_KNOW);
  const afterTheMiss = await state("halving");
  expect(afterTheMiss).toMatchObject({ mastery: 0, evidence_count: 1 });

  expect(await answer("a1", await rightAnswer("a1"))).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect(await newestAttempt()).toMatchObject({ status: "graded", score: 1, round: 2, model: "rule", graded_at: expect.any(String) });
  expect(await answer("a1--other", await rightAnswer("a1"))).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect(await newestAttempt()).toMatchObject({ status: "graded", score: 1, round: 1, helped: true });
  expect(await answer("a1--other", DONT_KNOW)).toMatchObject({ status: "ok", feedback: { score: 0 } });
  expect(await state("halving")).toEqual(afterTheMiss);
});

it("a first try at another question on the idea counts, and so does the same question in a later sitting", async () => {
  await answer("a2", await rightAnswer("a2"));
  const raised = await state("halving");
  expect(raised).toMatchObject({ evidence_count: 2 });
  expect(Number(raised!.mastery)).toBeGreaterThan(0);
  await nextSitting();
  await answer("a1", await rightAnswer("a1"));
  expect(await newestAttempt()).toMatchObject({ round: 1 });
  expect(await state("halving")).toMatchObject({ evidence_count: 3 });
});

it("a typed checkpoint answer that needed a reply counts only when it is still wrong", async () => {
  const { answerQuestion, startRecall } = await actions();
  await startRecall(LESSON).catch(() => {});
  const { COLS, turn } = await import("@/lib/assess/session");
  const checkpoint = (await learn.from("assessments").select(COLS).eq("user_id", learner).single().throwOnError()).data! as unknown as Parameters<typeof turn>[2];
  const asked = async () => (await turn(db, learner, checkpoint)).next!.question.slug;
  expect(await asked()).toBe(`${LESSON}--r1`);
  const before = await state("halving");
  expect(await answerQuestion(checkpoint.id, await asked(), JSON.stringify(["1", "//", "cards"].map((typed) => TYPED + typed)), 1, record())).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect(await newestAttempt()).toMatchObject({ status: "graded", score: 1, helped: true });
  expect(await state("halving")).toMatchObject({ mastery: before!.mastery, evidence_count: before!.evidence_count, card: before!.card });

  expect(await asked()).toBe(`${LESSON}--r2`);
  await answerQuestion(checkpoint.id, await asked(), DONT_KNOW, 1, record());
  expect(await state("binary-search")).toMatchObject({ mastery: 0, evidence_count: 1 });
});

it("the concept page and the next checkpoint leave out questions asked again in one sitting", async () => {
  const [searching, { id: exercise_id }] = [(await learn.from("concepts").select("id").eq("slug", "binary-search").single().throwOnError()).data!, await row(`${LESSON}--r2`)];
  await learn.from("attempts").insert({ user_id: learner, exercise_id, answer: "[]", status: "graded", score: 1, round: 2 }).throwOnError();
  const { conceptDetails } = await import("@/app/(app)/concepts/actions");
  expect((await conceptDetails(searching.id))?.history.abilities).toEqual([{ name: "Use it", right: 0, of: 1 }]);
  const { start, turn } = await import("@/lib/assess/session");
  const review = await start(db, learner, null, [searching.id]);
  expect((await turn(db, learner, review)).next).toMatchObject({ question: { stage: "apply" } });
});

it("a due review that is right only on a later try is put off until a first try can count again, and raises nothing", async () => {
  const { answerQuestion } = await actions();
  const { start, turn, dueConcepts } = await import("@/lib/assess/session");
  const [searching, { id: exercise_id }] = [(await learn.from("concepts").select("id").eq("slug", "binary-search").single().throwOnError()).data!, await row(`${LESSON}--r2`)];
  const anHourAgo = new Date(Date.now() - 3_600_000).toISOString();
  await learn.from("concept_state").update({ due: anHourAgo }).eq("user_id", learner).eq("concept_id", searching.id).throwOnError();
  const before = await state("binary-search");
  const review = await start(db, learner, null, [searching.id]);
  const typed = JSON.stringify(["mid + 1", "mid - 1"].map((line) => TYPED + line));
  expect((await turn(db, learner, review)).next!.question.id).toBe(exercise_id);
  expect(await answerQuestion(review.id, `${LESSON}--r2`, typed, 0, record())).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect((await newestAttempt()).round).toBeGreaterThan(1);
  const after = await state("binary-search");
  expect(after).toMatchObject({ mastery: before!.mastery, evidence_count: before!.evidence_count, card: before!.card });
  expect(Date.parse(after!.due)).toBeGreaterThan(Date.now() + (SITTING_HOURS - 1) * 3_600_000);
  const { concepts, dueCount } = await dueConcepts(db, learner);
  expect(concepts.slice(0, dueCount)).not.toContain(searching.id);

  const farOff = new Date(Date.now() + 30 * 86_400_000).toISOString();
  await learn.from("concept_state").update({ due: farOff }).eq("user_id", learner).eq("concept_id", searching.id).throwOnError();
  await learn.from("assessments").update({ finished_at: new Date().toISOString() }).eq("id", review.id).throwOnError();
  const again = await start(db, learner, null, [searching.id]);
  await answerQuestion(again.id, `${LESSON}--r2`, typed, 0, record());
  expect(Date.parse((await state("binary-search"))!.due)).toBe(Date.parse(farOff));
});
