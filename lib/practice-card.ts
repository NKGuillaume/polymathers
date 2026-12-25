import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { rung } from "@/lib/assess/level";
import type { Question } from "@/lib/assess/session";
import type { Stage } from "@/lib/content/schema";
import { RULE_GRADED_FORMATS } from "@/lib/content/task";
import { allRows } from "@/lib/supabase/all";

const LESSON_QUESTIONS = 3;

export type CardReason = "missed" | "lesson" | "earlier";
type Candidate = { id: string; concept_id: string; stage: Stage | null };
type Choice = { lessonConcepts: string[]; missedConcepts: string[]; relatedConcepts: string[]; lastSeen: Record<string, number> };

export function chooseCard<T extends Candidate>(pool: T[], { lessonConcepts, missedConcepts, relatedConcepts, lastSeen }: Choice): (T & { reason: CardReason })[] {
  const seenAt = (question: T) => lastSeen[question.id] ?? 0;
  const difficulty = (question: T) => (question.stage ? rung(question.stage) : 0);
  const unseenThenHardest = (first: T, second: T) => Number(seenAt(first) > 0) - Number(seenAt(second) > 0) || difficulty(second) - difficulty(first) || seenAt(first) - seenAt(second);
  const chosen: (T & { reason: CardReason })[] = [];
  const add = (concepts: string[], reason: CardReason) => {
    const left = pool.filter((question) => concepts.includes(question.concept_id) && !chosen.some((other) => other.id === question.id));
    const next = left.toSorted(unseenThenHardest)[0];
    if (next) chosen.push({ ...next, reason });
  };
  const missedFirst = [...missedConcepts, ...lessonConcepts.filter((concept) => !missedConcepts.includes(concept))];
  for (let round = 0; round < LESSON_QUESTIONS; round++)
    for (const concept of missedFirst) if (chosen.length < LESSON_QUESTIONS) add([concept], missedConcepts.includes(concept) ? "missed" : "lesson");
  add(relatedConcepts.filter((concept) => !missedFirst.includes(concept)), "earlier");
  return chosen;
}

export type CardQuestion = Pick<Question, "id" | "slug" | "format" | "prompt" | "options" | "unit"> & { concept_id: string; stage: Stage | null; concepts: { name: string } };

export async function practiceCard(db: SupabaseClient, userId: string, lessonConcepts: string[], missedConcepts: string[], prereqs: Record<string, string[]>) {
  const learn = db.schema("learn");
  const builtOnThese = Object.keys(prereqs).filter((concept) => prereqs[concept].some((earlier) => lessonConcepts.includes(earlier)));
  const relatedConcepts = [...new Set([...lessonConcepts.flatMap((concept) => prereqs[concept] ?? []), ...builtOnThese])];
  const pool = await allRows<CardQuestion>("practice card lookup", (from, to) =>
    learn.from("exercises").select("id, slug, format, prompt, options, unit, concept_id, stage, concepts!inner(name), lessons!inner(status, lesson_progress!inner(user_id))")
      .in("concept_id", [...lessonConcepts, ...relatedConcepts]).in("kind", ["check", "end_check"]).in("format", RULE_GRADED_FORMATS)
      .eq("lessons.status", "published").eq("lessons.lesson_progress.user_id", userId).not("lessons.lesson_progress.completed_at", "is", null)
      .order("id").range(from, to).overrideTypes<CardQuestion[], { merge: false }>());
  const answers = await Promise.all((["attempts", "practice_answers"] as const).map((table) =>
    allRows<{ exercise_id: string; created_at: string }>("earlier answers lookup", (from, to) =>
      learn.from(table).select("exercise_id, created_at, exercises!inner(concept_id)").eq("user_id", userId).in("exercises.concept_id", [...lessonConcepts, ...relatedConcepts])
        .order("created_at").order("id").range(from, to).overrideTypes<{ exercise_id: string; created_at: string }[], { merge: false }>())));
  const lastSeen: Record<string, number> = {};
  for (const answer of answers.flat()) lastSeen[answer.exercise_id] = Math.max(lastSeen[answer.exercise_id] ?? 0, Date.parse(answer.created_at));
  return chooseCard(pool, { lessonConcepts, missedConcepts, relatedConcepts, lastSeen });
}
