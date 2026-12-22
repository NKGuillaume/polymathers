import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Card } from "ts-fsrs";
import type { Rubric, Stage } from "@/lib/content/schema";
import { scoreFromCriteria } from "@/lib/ai/grader";
import { evidence as stageEvidence, PASS } from "@/lib/assess/engine";
import { gradeByRule, type AnswerKey } from "@/lib/assess/rule";
import type { AiProvider, GradeView } from "@/lib/ai/provider";
import { recordSpend, takeAiCall, type AiGate } from "@/lib/ai/usage";
import { visibleLesson } from "@/lib/lesson";
import { nextMastery } from "@/lib/pks/mastery";
import { ratingForScore, scheduleCard } from "@/lib/review/fsrs";

export const ANSWER_MAX = 4000;

export type Rejected = "empty" | "too_long" | "not_enrolled" | "not_found" | "signed_out";
export type SubmitResult =
  | { status: "graded"; score: number; grade: GradeView }
  | { status: "pending"; reason: Exclude<AiGate, "ok"> | "error" | "not_allowed"; attemptId: string }
  | { status: "rejected"; reason: Rejected };
/** db is a service-role client; userId is the session user, who must own the attempt. */
export type GradeDeps = { db: SupabaseClient; ai: AiProvider; now: () => Date; userId: string };

/** The trimmed answer, or why it can't be saved. Mirrors save_attempt's 4000-character cap. */
export function cleanAnswer(answer: string): string | { reason: "empty" | "too_long" } {
  const a = typeof answer === "string" ? answer.trim() : "";
  if (!a) return { reason: "empty" };
  return a.length > ANSWER_MAX ? { reason: "too_long" } : a;
}

type AttemptRow = {
  user_id: string;
  status: string;
  answer: string;
  score: number | string | null;
  grade: GradeView | null;
  exercises: { format: string; stage: Stage | null; answer_key: AnswerKey | null; prompt: string; rubric: Rubric; reference_answer: string; concept_id: string | null; lessons: { slug: string; pathways: { sources: { ai_allowed: boolean } | null } | null } };
};

/** Grades a pending attempt the user owns: gate, grade, then record_result (one retry on "stale"). Never throws for AI or DB trouble. */
export async function gradeAttempt(attemptId: string, deps: GradeDeps): Promise<SubmitResult> {
  const { db, ai, now, userId } = deps;
  const learn = db.schema("learn");
  const read = () =>
    learn
      .from("attempts")
      .select("user_id, status, answer, score, grade, exercises(format, stage, answer_key, prompt, rubric, reference_answer, concept_id, lessons(slug, pathways(sources(ai_allowed))))")
      .eq("id", attemptId)
      .maybeSingle<AttemptRow>();
  const { data: row, error } = await read();
  if (error) throw new Error(`gradeAttempt: attempt lookup failed: ${error.message}`);
  // record_result has no user binding, so ownership and visibility are checked here
  if (!row || row.user_id !== userId || !(await visibleLesson(db, userId, row.exercises.lessons.slug)))
    return { status: "rejected", reason: "not_found" };
  if (row.status === "graded") return stored(row);
  const pending = (reason: Exclude<AiGate, "ok"> | "error" | "not_allowed"): SubmitResult => ({ status: "pending", reason, attemptId });
  const ex = row.exercises;
  let score: number;
  let grade: GradeView;
  let model = "rule";
  let spend: Promise<void> | undefined;

  const ruled = gradeByRule(ex.format, row.answer, ex.answer_key, ex.reference_answer);
  if (ruled) ({ score, grade } = ruled);
  else {
    // exercises quote the book and their rubric and answer key are written from it: no source permission, no OpenAI (and no slot taken)
    if (ex.lessons.pathways?.sources?.ai_allowed !== true) return pending("not_allowed");

    const gate = await takeAiCall(userId, "grade");
    if (gate !== "ok") return pending(gate);

    let g: Awaited<ReturnType<AiProvider["grade"]>>;
    try {
      // book-derived text (prompt, rubric, answer key) is sent only because the source's ai_allowed was checked above
      g = await ai.grade({ prompt: ex.prompt, rubric: ex.rubric, reference_answer: ex.reference_answer, answer: row.answer });
    } catch (e) {
      console.error("gradeAttempt: grader failed", e);
      // no usage to bill: just release the slot's reservation
      await recordSpend(userId, { model: "fake", inputTokens: 0, outputTokens: 0 }, "grade").catch((e) => console.error("gradeAttempt: release failed", e));
      return pending("error");
    }
    // spend counts even if record_result fails below
    spend = recordSpend(userId, g.usage, "grade").catch((e) => console.error("gradeAttempt: recordSpend failed", e));
    model = g.usage.model;
    // only the GradeView fields are stored and returned: never usage, never the answer key
    grade = {
      criteria: g.criteria.map(({ criterion, score, comment }) => ({ criterion, score, comment })),
      strengths: g.strengths,
      misconceptions: g.misconceptions,
      feedback: g.feedback,
    };
    score = scoreFromCriteria(ex.rubric, grade.criteria);
  }
  try {
    const rating = ratingForScore(score);
    const shown = ex.stage ? stageEvidence(score, ex.stage) : score;
    for (let i = 0; i < 2; i++) {
      let mastery = nextMastery(0, shown, 0);
      let card: Card | null = null;
      let evidence = 0;
      if (ex.concept_id) {
        const { data: st, error: serr } = await learn
          .from("concept_state")
          .select("mastery, evidence_count, card")
          .eq("user_id", userId)
          .eq("concept_id", ex.concept_id)
          .maybeSingle<{ mastery: number | string; evidence_count: number; card: Card | null }>();
        if (serr) throw new Error(`concept_state lookup failed: ${serr.message}`);
        evidence = st?.evidence_count ?? 0;
        const before = Number(st?.mastery ?? 0);
        mastery = nextMastery(before, shown, evidence);
        // the stage cap limits how far a right answer lifts mastery; it must never lower it
        if (shown < score && score >= PASS) mastery = Math.max(before, mastery);
        card = scheduleCard(st?.card ?? null, rating, now());
      }
      const { data: res, error: rerr } = await learn.rpc("record_result", {
        p_attempt: attemptId,
        p_grade: grade,
        p_score: score,
        p_mastery: mastery,
        // a concept-less exercise has no card to write; record_result requires these only with a concept
        p_card: card,
        p_due: card ? new Date(card.due).toISOString() : null,
        p_expected_evidence: evidence,
        p_model: model,
      });
      if (rerr) throw new Error(`record_result failed: ${rerr.message}`);
      if (res === "ok") return { status: "graded", score, grade };
      if (res === "already_graded") {
        const { data: again, error: aerr } = await read();
        if (aerr || !again) throw new Error("re-read after already_graded failed");
        return stored(again);
      }
      if (res !== "stale") throw new Error(`record_result returned ${String(res)}`);
    }
    throw new Error("record_result stale twice");
  } catch (e) {
    console.error("gradeAttempt:", e);
    return pending("error");
  } finally {
    await spend;
  }
}

function stored(row: AttemptRow): SubmitResult {
  const g = row.grade!;
  return {
    status: "graded",
    score: Number(row.score),
    grade: { criteria: g.criteria, strengths: g.strengths, misconceptions: g.misconceptions, feedback: g.feedback },
  };
}
