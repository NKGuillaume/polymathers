import { randomUUID } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { localDb } from "./db";

const connection = vi.hoisted(() => ({ learner: null as unknown, admin: null as unknown }));
vi.mock("next/server", () => ({ after: () => {} }));
vi.mock("next/navigation", () => ({ redirect: (to: string) => { throw new Error(`sent to ${to}`); }, usePathname: () => "/", useRouter: () => ({}) }));
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => connection.learner }));
vi.mock("@/lib/supabase/admin", () => ({ adminClient: () => connection.admin }));
import { answerTask, finishSession, startRecall } from "@/app/(app)/assess-actions";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const email = `outage-${tag}@example.test`;
const add = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let user: string, subject: string, pathway: string, lesson: string, concept: string;

const NOTHING = () => false;
let isLost: (address: string) => boolean = NOTHING;
const losing: typeof fetch = async (address, init) =>
  isLost(decodeURIComponent(String(address))) ? new Response('{"message":"lost"}', { status: 500, headers: { "content-type": "application/json" } }) : fetch(address, init);
const connect = (key: string): SupabaseClient => createClient(process.env.SUPABASE_URL!, key, { auth: { persistSession: false }, global: { fetch: losing } });

beforeAll(async () => {
  const made = await db.auth.admin.createUser({ email, password: tag, email_confirm: true });
  if (made.error) throw made.error;
  user = made.data.user.id;
  subject = await add("subjects", { slug: `s-${tag}`, name: "S" });
  pathway = await add("pathways", { subject_id: subject, slug: `p-${tag}`, title: "P" });
  lesson = await add("lessons", { pathway_id: pathway, slug: `l-${tag}`, position: 1, title: "L", status: "published", sections: [] });
  concept = await add("concepts", { subject_id: subject, slug: `c-${tag}`, name: "C" });
  await learn.from("lesson_concepts").insert({ lesson_id: lesson, concept_id: concept }).throwOnError();
  await add("exercises", { lesson_id: lesson, slug: `q-${tag}`, concept_id: concept, kind: "check", format: "numeric", dimension: "application", prompt: "p", difficulty: 2, answer_key: { value: 1, tolerance: 0 }, reference_answer: "Because." });
  await learn.from("enrollments").insert({ user_id: user, pathway_id: pathway }).throwOnError();
  const learner = connect(process.env.SUPABASE_ANON_KEY!);
  const { error } = await learner.auth.signInWithPassword({ email, password: tag });
  if (error) throw error;
  [connection.learner, connection.admin] = [learner, connect(process.env.SUPABASE_SERVICE_ROLE_KEY!)];
});
beforeEach(() => { isLost = NOTHING; });
afterAll(async () => {
  await db.auth.admin.deleteUser(user);
  await learn.from("lessons").delete().eq("id", lesson).throwOnError();
  await learn.from("pathways").delete().eq("id", pathway).throwOnError();
  await learn.from("concepts").delete().eq("id", concept).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
});

it("a verdict that can't be explained is an error the learner can retry, not a bare \"Not quite\"", async () => {
  isLost = (address) => address.includes("select=answer_key,reference_answer");
  await expect(answerTask(`q-${tag}`, "2")).rejects.toThrow("feedback lookup failed");
  isLost = NOTHING;
  const result = await answerTask(`q-${tag}`, "2");
  expect(result).toMatchObject({ status: "ok", feedback: { score: 0, correct: "1" } });
});

it("a sign-in service that can't be reached doesn't tell the learner they are signed out", async () => {
  isLost = (address) => address.includes("/auth/v1/user");
  await expect(answerTask(`q-${tag}`, "2")).rejects.toThrow("sign-in check failed");
});

it("a checkpoint that can't check enrolment doesn't act as if the learner never joined", async () => {
  isLost = (address) => address.includes("/enrollments");
  await expect(startRecall(`l-${tag}`)).rejects.toThrow("enrolment lookup failed");
});

it("a result that can't be read is an error, not a trip back to Today", async () => {
  await expect(startRecall(`l-${tag}`)).rejects.toThrow(`sent to /lesson/l-${tag}/recall`);
  const session = (await learn.from("assessments").select("id").eq("user_id", user).single().throwOnError()).data!.id;
  isLost = (address) => address.includes("/assessments?");
  await expect(finishSession(session)).rejects.toThrow("finishSession: lost");
});
