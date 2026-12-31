import { beforeEach, describe, expect, it, vi } from "vitest";

const { takeAiCall, recordSpend, visibleLesson } = vi.hoisted(() => ({ takeAiCall: vi.fn(), recordSpend: vi.fn(), visibleLesson: vi.fn() }));
vi.mock("@/lib/ai/usage", () => ({ takeAiCall, recordSpend }));
vi.mock("@/lib/lesson", () => ({ visibleLesson }));
import type { SupabaseClient } from "@supabase/supabase-js";
import { FakeProvider } from "@/lib/ai/fake";
import { scoreFromCriteria } from "@/lib/ai/grader";
import { cleanAnswer, gradeAttempt, isLaterTry } from "@/lib/grading/submit";

const U = "00000000-0000-0000-0000-000000000001";
const A = "00000000-0000-0000-0000-0000000000a1";
const rubric = [
  { criterion: "Ordered", weight: 0.5, description: "Mentions order" },
  { criterion: "Numbers", weight: 0.5, description: "Mentions a list of numbers" },
];
const REF = "An ordered list of numbers, the secret key.";
const attemptRow = (over: Record<string, unknown> = {}) => ({
  id: A, user_id: U, status: "pending", answer: "a list in order", score: null, grade: null, round: 1, helped: false, assessments: null,
  exercises: { slug: "sums--e1", prompt: "What is a sequence?", rubric, reference_answer: REF, concept_id: "c-1", lessons: { slug: "sums", pathways: { sources: { ai_allowed: true } } } },
  ...over,
});

function fakeDb(o: { attempt?: unknown; states?: unknown[]; results?: { data?: unknown; error?: unknown }[] } = {}) {
  const states = [...(o.states ?? [])];
  const results = [...(o.results ?? [{ data: "ok", error: null }])];
  const reads: string[] = [];
  const rpc = vi.fn(async () => results.shift() ?? { data: "ok", error: null });
  const from = (table: string) => {
    const q = {
      select: () => q,
      eq: () => q,
      maybeSingle: async () => {
        reads.push(table);
        return { data: table === "attempts" ? (o.attempt === undefined ? attemptRow() : o.attempt) : (states.shift() ?? null), error: null };
      },
    };
    return q;
  };
  return { db: { schema: () => ({ from, rpc }) } as unknown as SupabaseClient, rpc, reads };
}

const now = () => new Date("2026-12-19T12:00:00Z");
const deps = (db: SupabaseClient, ai = new FakeProvider()) => ({ db, ai, now, userId: U });

beforeEach(() => {
  takeAiCall.mockReset().mockResolvedValue("ok");
  recordSpend.mockReset().mockResolvedValue(undefined);
  visibleLesson.mockReset().mockResolvedValue({ lesson: { id: "l" }, pathway: { id: "p" } });
});

describe("isLaterTry", () => {
  const tried = (over: Record<string, unknown> = {}, slug = "sums--c1") => ({ round: 1, helped: false, assessments: null, exercises: { slug }, ...over });
  const checkpoint = { assessments: { test_out: false } };
  it.each([
    ["the first answer", tried(), 1, false],
    ["an answer from before tries were numbered", tried({ round: null }), 1, false],
    ["the same question again", tried({ round: 2 }), 1, true],
    ["a second miss on the same question", tried({ round: 2 }), 0, true],
    ["a right case, which comes after a miss", tried({ helped: true }, "sums--c1--other"), 1, true],
    ["a missed case", tried({ helped: true }, "sums--c1--other"), 0, true],
    ["a typed checkpoint answer, right after a reply", tried({ ...checkpoint, helped: true }), 1, true],
    ["a typed checkpoint answer, still wrong after the replies", tried({ ...checkpoint, helped: true }), 0.5, false],
    ["a due review in practice, after opening the lesson", tried({ helped: true }), 1, false],
  ])("%s", (_, row, score, later) => expect(isLaterTry(row, score)).toBe(later));
});

describe("gradeAttempt", () => {
  it("retries once on stale: record_result is called twice, the second time with the re-read evidence", async () => {
    const { db, rpc } = fakeDb({
      states: [{ mastery: 0, evidence_count: 0, card: null }, { mastery: 0.5, evidence_count: 1, card: null }],
      results: [{ data: "stale", error: null }, { data: "ok", error: null }],
    });
    const r = await gradeAttempt(A, deps(db));
    expect(r.status).toBe("graded");
    expect(rpc).toHaveBeenCalledTimes(2);
    expect((rpc.mock.calls[0] as unknown[])[1]).toMatchObject({ p_expected_evidence: 0 });
    expect((rpc.mock.calls[1] as unknown[])[1]).toMatchObject({ p_expected_evidence: 1 });
  });

  it("stays pending without calling the grader when the gate says user_limit", async () => {
    takeAiCall.mockResolvedValue("user_limit");
    const ai = new FakeProvider();
    const grade = vi.spyOn(ai, "grade");
    const { db, rpc } = fakeDb();
    expect(await gradeAttempt(A, deps(db, ai))).toEqual({ status: "pending", reason: "user_limit", attemptId: A });
    expect(grade).not.toHaveBeenCalled();
    expect(rpc).not.toHaveBeenCalled();
    expect(recordSpend).not.toHaveBeenCalled();
  });

  it("sends the score from scoreFromCriteria, and no required argument is null", async () => {
    const { db, rpc } = fakeDb({ states: [null] });
    const r = await gradeAttempt(A, deps(db));
    const expected = scoreFromCriteria(rubric, (await new FakeProvider().grade({ prompt: "", rubric, reference_answer: "", answer: "" })).criteria);
    const [name, args] = rpc.mock.calls[0] as unknown as [string, Record<string, unknown>];
    expect(name).toBe("record_result");
    expect(args.p_score).toBe(expected);
    expect(r).toMatchObject({ status: "graded", score: expected });
    for (const k of ["p_attempt", "p_grade", "p_score", "p_mastery", "p_card", "p_due", "p_expected_evidence", "p_model"]) expect(args[k], k).not.toBeNull();
    expect(args.p_expected_evidence).toBe(0);
    expect(args.p_model).toBe("fake");
    expect(recordSpend).toHaveBeenCalledWith(U, expect.objectContaining({ model: "fake" }), "grade");
  });

  it("releases the grade reservation when the grader throws", async () => {
    const ai = new FakeProvider();
    vi.spyOn(ai, "grade").mockRejectedValue(new Error("openai down"));
    const { db } = fakeDb({ states: [null] });
    expect(await gradeAttempt(A, deps(db, ai))).toEqual({ status: "pending", reason: "error", attemptId: A });
    expect(recordSpend).toHaveBeenCalledWith(U, expect.objectContaining({ inputTokens: 0, outputTokens: 0 }), "grade");
  });

  it("never sends reference_answer to the client", async () => {
    const { db, rpc } = fakeDb({ states: [null] });
    const r = await gradeAttempt(A, deps(db));
    expect(r.status).toBe("graded");
    const out = JSON.stringify(r);
    expect(out).not.toContain("reference_answer");
    expect(out).not.toContain(REF);
    expect(out).not.toContain("usage");
    const stored = JSON.stringify((rpc.mock.calls[0] as unknown as [string, { p_grade: unknown }])[1].p_grade);
    expect(stored).not.toContain(REF);
  });

  it("records spend even when record_result fails after grading, and the attempt stays pending", async () => {
    const { db } = fakeDb({ states: [null], results: [{ data: null, error: { message: "boom" } }] });
    expect(await gradeAttempt(A, deps(db))).toEqual({ status: "pending", reason: "error", attemptId: A });
    expect(recordSpend).toHaveBeenCalledTimes(1);
  });

  it("is pending (error) when stale twice", async () => {
    const { db, rpc } = fakeDb({ states: [null, null], results: [{ data: "stale" }, { data: "stale" }] });
    expect(await gradeAttempt(A, deps(db))).toMatchObject({ status: "pending", reason: "error" });
    expect(rpc).toHaveBeenCalledTimes(2);
    expect(recordSpend).toHaveBeenCalledTimes(1);
  });

  it("refuses another learner's attempt, or one whose lesson they can't see, before any AI call", async () => {
    const { db } = fakeDb({ attempt: attemptRow({ user_id: "00000000-0000-0000-0000-000000000002" }) });
    expect(await gradeAttempt(A, deps(db))).toEqual({ status: "rejected", reason: "not_found" });
    visibleLesson.mockResolvedValue(null);
    expect(await gradeAttempt(A, deps(fakeDb().db))).toEqual({ status: "rejected", reason: "not_found" });
    expect(await gradeAttempt(A, deps(fakeDb({ attempt: null }).db))).toEqual({ status: "rejected", reason: "not_found" });
    expect(takeAiCall).not.toHaveBeenCalled();
  });

  it("returns the stored grade of an already graded attempt without another AI call", async () => {
    const grade = { criteria: [{ criterion: "Ordered", score: 1, comment: "ok" }], strengths: [], misconceptions: [], feedback: "Good" };
    const { db, rpc } = fakeDb({ attempt: attemptRow({ status: "graded", score: 0.9, grade }) });
    expect(await gradeAttempt(A, deps(db))).toEqual({ status: "graded", score: 0.9, grade });
    expect(takeAiCall).not.toHaveBeenCalled();
    expect(rpc).not.toHaveBeenCalled();
  });

  it.each([false, null])("does not grade (no slot, no grader) when the source's ai_allowed is %s", async (allowed) => {
    const ai = new FakeProvider();
    const grade = vi.spyOn(ai, "grade");
    const row = attemptRow();
    row.exercises.lessons.pathways = { sources: allowed === null ? null : { ai_allowed: allowed } } as never;
    const { db, rpc } = fakeDb({ attempt: row });
    expect(await gradeAttempt(A, deps(db, ai))).toEqual({ status: "pending", reason: "not_allowed", attemptId: A });
    expect(takeAiCall).not.toHaveBeenCalled();
    expect(grade).not.toHaveBeenCalled();
    expect(rpc).not.toHaveBeenCalled();
  });

  it("is pending (error) when the grader throws; the call slot is already spent", async () => {
    const ai = new FakeProvider();
    vi.spyOn(ai, "grade").mockRejectedValue(new Error("down"));
    const { db, rpc } = fakeDb();
    expect(await gradeAttempt(A, deps(db, ai))).toEqual({ status: "pending", reason: "error", attemptId: A });
    expect(rpc).not.toHaveBeenCalled();
  });
});

describe("cleanAnswer", () => {
  it("trims, and rejects empty or over 4000 characters", () => {
    expect(cleanAnswer("  hi \n")).toBe("hi");
    expect(cleanAnswer("   ")).toEqual({ reason: "empty" });
    expect(cleanAnswer("x".repeat(4000))).toBe("x".repeat(4000));
    expect(cleanAnswer(` ${"x".repeat(4000)} `)).toBe("x".repeat(4000));
    expect(cleanAnswer("x".repeat(4001))).toEqual({ reason: "too_long" });
    expect(cleanAnswer("a\0b \ud83d c \u{1f600}")).toBe("ab  c \u{1f600}");
    expect(cleanAnswer("\0\udc00")).toEqual({ reason: "empty" });
    expect(cleanAnswer(42 as unknown as string)).toEqual({ reason: "empty" });
  });
});
