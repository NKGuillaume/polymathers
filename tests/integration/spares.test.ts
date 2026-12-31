import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { localDb } from "./db";
import { enrolledLearner } from "./new-learner";

const signedIn: { client: SupabaseClient | null } = { client: null };
vi.mock("next/server", () => ({ after: () => {} }));
vi.mock("next/navigation", () => ({ redirect: () => { throw new Error("redirect"); } }));
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => signedIn.client }));

const db = localDb();
const learn = db.schema("learn");
let learner: string;

const answer = async (slug: string, raw: string, answerId: string = randomUUID()) => {
  const { answerTask } = await import("@/app/(app)/assess-actions");
  return answerTask(slug, raw, { answerId, milliseconds: 5 });
};
const saved = async () =>
  (await learn.from("attempts").select("score, helped, assessment_id, exercises!inner(slug)").eq("user_id", learner).order("created_at").throwOnError()).data!
    .map((a) => ({ slug: (a.exercises as unknown as { slug: string }).slug, score: Number(a.score), helped: a.helped, inCheckpoint: a.assessment_id !== null }));
const setStage = (slug: string, stage: string) => learn.from("exercises").update({ stage }).eq("slug", slug).throwOnError();

beforeAll(async () => {
  const made = await enrolledLearner(db, "sums");
  learner = made.id;
  signedIn.client = made.client;
});
afterAll(async () => {
  await db.auth.admin.deleteUser(learner);
});

it("a lesson never takes an answer to a written or a harder checkpoint question", async () => {
  await setStage("sums--n1", "distinguish");
  expect(await answer("sums--n1", "12")).toEqual({ status: "moved" });
  await setStage("sums--n1", "apply");
  expect(await answer("sums--e1", "The sum of the terms")).toEqual({ status: "moved" });
  expect(await answer("no-such-question", "12")).toEqual({ status: "moved" });
  expect(await saved()).toEqual([]);
});

it("a spare question is graded and saved once, noted as helped, and the checkpoint asks another one at the same easy step", async () => {
  expect(await answer("sums--c3", "I don't know yet")).toMatchObject({ status: "ok", feedback: { score: 0 } });
  const sent = randomUUID();
  for (let send = 0; send < 2; send++) expect(await answer("sums--q1", "a", sent)).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect(await saved()).toEqual([
    { slug: "sums--c3", score: 0, helped: false, inCheckpoint: false },
    { slug: "sums--q1", score: 1, helped: true, inCheckpoint: false },
  ]);

  const { startRecall } = await import("@/app/(app)/assess-actions");
  await startRecall("sums").catch(() => {});
  const { COLS, turn } = await import("@/lib/assess/session");
  const checkpoint = (await learn.from("assessments").select(COLS).eq("user_id", learner).single().throwOnError()).data!;
  const { next } = await turn(db, learner, checkpoint as unknown as Parameters<typeof turn>[2]);
  expect(next).toMatchObject({ question: { slug: "sums--e1", stage: "recall" }, reason: "recall" });
});
