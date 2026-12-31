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
const savedIn = async (table: "attempts" | "practice_answers") =>
  (await learn.from(table).select("score, helped, round, exercises!inner(slug)").eq("user_id", learner).order("created_at").throwOnError()).data!
    .map((a) => ({ slug: (a.exercises as unknown as { slug: string }).slug, score: Number(a.score), helped: a.helped, round: a.round }));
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
  expect([...(await savedIn("attempts")), ...(await savedIn("practice_answers"))]).toEqual([]);
});

it("spare questions are saved once as helped practice, and change neither the level, the concept page nor where the checkpoint starts", async () => {
  expect(await answer("sums--c3", "I don't know yet")).toMatchObject({ status: "ok", feedback: { score: 0 } });
  const mastery = async () => (await learn.from("concept_state").select("mastery, evidence_count, due").eq("user_id", learner).throwOnError()).data;
  const before = await mastery();
  const sent = randomUUID();
  for (let send = 0; send < 2; send++) expect(await answer("sums--q1", "a", sent)).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect(await answer("sums--n1", "11")).toMatchObject({ status: "ok", feedback: { score: 0, correct: "12" } });
  expect(await savedIn("attempts")).toEqual([{ slug: "sums--c3", score: 0, helped: false, round: 1 }]);
  expect(await savedIn("practice_answers")).toEqual([
    { slug: "sums--q1", score: 1, helped: true, round: 1 },
    { slug: "sums--n1", score: 0, helped: true, round: 1 },
  ]);
  expect(await mastery()).toEqual(before);

  const series = (await learn.from("concepts").select("id").eq("slug", "series").single().throwOnError()).data!;
  const { conceptDetails } = await import("@/app/(app)/concepts/actions");
  expect((await conceptDetails(series.id))?.history).toEqual({ abilities: [], settings: [], last: null });

  const { startRecall } = await import("@/app/(app)/assess-actions");
  await startRecall("sums").catch(() => {});
  const { COLS, turn } = await import("@/lib/assess/session");
  const checkpoint = (await learn.from("assessments").select(COLS).eq("user_id", learner).single().throwOnError()).data!;
  const { next } = await turn(db, learner, checkpoint as unknown as Parameters<typeof turn>[2]);
  expect(next).toMatchObject({ question: { slug: "sums--e1", stage: "recall" }, reason: "recall" });
});
