import { randomUUID } from "node:crypto";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { loadContent } from "@/lib/content/load";
import { publish } from "@/lib/content/publish";
import { localDb } from "./db";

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
const tag = randomUUID().slice(0, 8);
let learner: string;
let checkpoint: string;

beforeAll(async () => {
  await publish(loadContent(path.resolve(__dirname, "../fixtures/content")), db);
  const email = `resend-${tag}@example.test`;
  const made = await db.auth.admin.createUser({ email, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  learner = made.data.user.id;
  signedIn.client = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await signedIn.client.auth.signInWithPassword({ email, password: tag });
  if (error) throw error;
  await learn.from("profiles").upsert({ user_id: learner, username: `resend${tag}`, verified_human: true }).throwOnError();
  const lesson = (await learn.from("lessons").select("pathway_id").eq("slug", "sums").single().throwOnError()).data!;
  await learn.from("enrollments").insert({ user_id: learner, pathway_id: lesson.pathway_id }).throwOnError();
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
