import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { localDb } from "./db";
import { enrolledLearner } from "./new-learner";

const GRADING_MS = 600;
const signedIn: { client: SupabaseClient | null } = { client: null };
const grader = { calls: 0 };
vi.mock("next/server", () => ({ after: () => {} }));
vi.mock("next/navigation", () => ({ redirect: () => { throw new Error("redirect"); } }));
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => signedIn.client }));
vi.mock("@/lib/ai/provider", () => ({
  aiProvider: () => ({
    grade: async ({ rubric }: { rubric: { criterion: string }[] }) => {
      grader.calls++;
      if (grader.calls > 1) throw new Error("the grader is down");
      await new Promise((done) => setTimeout(done, GRADING_MS));
      return { criteria: rubric.map((r) => ({ criterion: r.criterion, score: 1, comment: "" })), strengths: [], misconceptions: [], feedback: "", usage: { model: "fake", inputTokens: 0, outputTokens: 0 } };
    },
  }),
}));

const db = localDb();
const learn = db.schema("learn");
let learner: string;
let checkpoint: string;

beforeAll(async () => {
  const made = await enrolledLearner(db, "sums");
  learner = made.id;
  signedIn.client = made.client;
  const { startRecall } = await import("@/app/(app)/assess-actions");
  await startRecall("sums").catch(() => {});
  checkpoint = (await learn.from("assessments").select("id").eq("user_id", learner).single().throwOnError()).data!.id;
});
afterAll(async () => {
  await db.auth.admin.deleteUser(learner);
});

it("an answer sent again while the AI still grades it neither grades it twice nor closes the checkpoint", async () => {
  const { answerQuestion } = await import("@/app/(app)/assess-actions");
  const record = () => ({ answerId: randomUUID(), milliseconds: 5 });
  await answerQuestion(checkpoint, "sums--q1", "b", 0, record());
  const written = record();
  const first = answerQuestion(checkpoint, "sums--e1", "The sum of the terms", 0, written);
  await new Promise((done) => setTimeout(done, GRADING_MS / 2));
  expect(await answerQuestion(checkpoint, "sums--e1", "The sum of the terms", 0, written)).toEqual({ status: "moved" });
  expect(await first).toMatchObject({ status: "ok", feedback: { score: 1 } });
  expect(grader.calls).toBe(1);
  expect(await answerQuestion(checkpoint, "sums--n1", "12", 0, record())).toMatchObject({ status: "ok" });
  expect(await answerQuestion(checkpoint, "sums--e1", "The sum of the terms", 0, written)).toMatchObject({ status: "ok", feedback: { score: 1 } });
});

it("one id on two lesson tasks is refused, not a crash", async () => {
  const { answerTask } = await import("@/app/(app)/assess-actions");
  const shared = { answerId: randomUUID(), milliseconds: 5 };
  expect(await answerTask("sums--c1", "I don't know yet", shared)).toMatchObject({ status: "ok" });
  expect(await answerTask("sums--c2", "I don't know yet", shared)).toEqual({ status: "moved" });
});
