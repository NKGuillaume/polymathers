import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Card } from "ts-fsrs";
import { taskOfCase, type Rubric, type Stage } from "@/lib/content/schema";
import { scoreFromCriteria } from "@/lib/ai/grader";
import { evidence as stageEvidence, PASS } from "@/lib/assess/engine";
import { gradeByRule, type AnswerKey } from "@/lib/assess/rule";
import type { AiProvider, GradeView } from "@/lib/ai/provider";
import { recordSpend, takeAiCall, type AiGate } from "@/lib/ai/usage";
import { visibleLesson } from "@/lib/lesson";
import { nextMastery } from "@/lib/pks/mastery";
import { ratingForScore, scheduleCard, SITTING_MS } from "@/lib/review/fsrs";

export const ANSWER_MAX = 4000;

export type Rejected = "empty" | "too_long" | "not_enrolled" | "not_found" | "signed_out";
export type SubmitResult =
  | { status: "graded"; score: number; grade: GradeView }
  | { status: "pending"; reason: Exclude<AiGate, "ok"> | "error" | "not_allowed"; attemptId: string }
  | { status: "rejected"; reason: Rejected };
export type GradeDeps = { db: SupabaseClient; ai: AiProvider; now: () => Date; userId: string };

const NOT_STORABLE = /[\0\p{Surrogate}]/gu;

export function cleanAnswer(answer: string): string | { reason: "empty" | "too_long" } {
  const a = typeof answer === "string" ? answer.replace(NOT_STORABLE, "").trim() : "";
  if (!a) return { reason: "empty" };
  return a.length > ANSWER_MAX ? { reason: "too_long" } : a;
}

type Tried = Pick<AttemptRow, "round" | "helped" | "assessments"> & { exercises: { slug: string } };

export function isLaterTry({ round, helped, assessments, exercises }: Tried, score: number): boolean {
  const cameAfterAMiss = taskOfCase(exercises.slug) !== null;
  const isRightOnlyAfterReplies = helped && assessments !== null && score >= PASS;
  return (round ?? 1) > 1 || cameAfterAMiss || isRightOnlyAfterReplies;
}

async function putReviewOff(learn: ReturnType<SupabaseClient["schema"]>, userId: string, conceptId: string, now: Date): Promise<void> {
  const nextSitting = new Date(now.getTime() + SITTING_MS).toISOString();
  const { error } = await learn.from("concept_state").update({ due: nextSitting }).eq("user_id", userId).eq("concept_id", conceptId).lt("due", nextSitting);
  if (error) throw new Error(`review not put off: ${error.message}`);
}

type AttemptRow = {
  user_id: string;
  status: string;
  answer: string;
  score: number | string | null;
  grade: GradeView | null;
  round: number | null;
  helped: boolean;
  assessments: { test_out: boolean } | null;
  exercises: { slug: string; kind: string; format: string; stage: Stage | null; answer_key: AnswerKey | null; prompt: string; rubric: Rubric; reference_answer: string; concept_id: string | null; lessons: { slug: string; pathways: { sources: { ai_allowed: boolean } | null } | null } };
};

export async function gradeAttempt(attemptId: string, deps: GradeDeps): Promise<SubmitResult> {
  const { db, ai, now, userId } = deps;
  const learn = db.schema("learn");
  const read = () =>
    learn
      .from("attempts")
      .select("user_id, status, answer, score, grade, round, helped, assessments(test_out), exercises(slug, kind, format, stage, answer_key, prompt, rubric, reference_answer, concept_id, lessons(slug, pathways(sources(ai_allowed))))")
      .eq("id", attemptId)
      .maybeSingle<AttemptRow>();
  const { data: row, error } = await read();
  if (error) throw new Error(`gradeAttempt: attempt lookup failed: ${error.message}`);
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
    if (ex.lessons.pathways?.sources?.ai_allowed !== true) return pending("not_allowed");

    const gate = await takeAiCall(userId, "grade");
    if (gate !== "ok") return pending(gate);

    let g: Awaited<ReturnType<AiProvider["grade"]>>;
    try {
      g = await ai.grade({ prompt: ex.prompt, rubric: ex.rubric, reference_answer: ex.reference_answer, answer: row.answer });
    } catch (e) {
      console.error("gradeAttempt: grader failed", e);
      await recordSpend(userId, { model: "fake", inputTokens: 0, outputTokens: 0 }, "grade").catch((e) => console.error("gradeAttempt: release failed", e));
      return pending("error");
    }
    spend = recordSpend(userId, g.usage, "grade").catch((e) => console.error("gradeAttempt: recordSpend failed", e));
    model = g.usage.model;
    grade = {
      criteria: g.criteria.map(({ criterion, score, comment }) => ({ criterion, score, comment })),
      strengths: g.strengths,
      misconceptions: g.misconceptions,
      feedback: g.feedback,
    };
    score = scoreFromCriteria(ex.rubric, grade.criteria);
  }
  const savedMeanwhile = async () => {
    const { data: again, error } = await read();
    if (error || !again) throw new Error("re-read after already_graded failed");
    return stored(again);
  };
  try {
    if (isLaterTry(row, score)) {
      if (ex.concept_id && ex.kind === "end_check" && score >= PASS) await putReviewOff(learn, userId, ex.concept_id, now());
      const { data: saved, error: uerr } = await learn.from("attempts").update({ status: "graded", score, grade, model, graded_at: now().toISOString() }).eq("id", attemptId).eq("status", "pending").select("id");
      if (uerr) throw new Error(`later try not graded: ${uerr.message}`);
      return saved.length ? { status: "graded", score, grade } : await savedMeanwhile();
    }
    const rating = ratingForScore(score);
    const shown = ex.stage ? stageEvidence(score, ex.stage) : score;
    for (let i = 0; i < 2; i++) {
      let mastery: number | null = nextMastery(0, shown, 0);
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
        if (shown < score && score >= PASS) mastery = Math.max(before, mastery);
        card = scheduleCard(st?.card ?? null, rating, now());
        const missedBeforeTheLesson = row.assessments?.test_out && score < PASS && evidence === 0;
        if (missedBeforeTheLesson) mastery = card = null;
      }
      const { data: res, error: rerr } = await learn.rpc("record_result", {
        p_attempt: attemptId,
        p_grade: grade,
        p_score: score,
        p_mastery: mastery,
        p_card: card,
        p_due: card ? new Date(card.due).toISOString() : null,
        p_expected_evidence: evidence,
        p_model: model,
      });
      if (rerr) throw new Error(`record_result failed: ${rerr.message}`);
      if (res === "ok") return { status: "graded", score, grade };
      if (res === "already_graded") return await savedMeanwhile();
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
