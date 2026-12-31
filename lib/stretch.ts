import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { prereqMap } from "@/lib/assess/session";
import { isCheckpoint, taskOfCase } from "@/lib/content/schema";
import { RULE_GRADED_FORMATS } from "@/lib/content/task";
import { masteryLevel, type ConceptState } from "@/lib/pks/level";
import { allRows } from "@/lib/supabase/all";

export type StretchItem = { id: string; slug: string; concept_id: string };
type OpenQuestion = { concept_id: string | null; lessons: { lesson_progress: { completed_at: string | null }[] } };
type LearnerRecord = { states: Record<string, ConceptState>; openQuestions: OpenQuestion[] };

export function frontierConcepts(prereqs: Record<string, string[]>, { states, openQuestions }: LearnerRecord): Set<string> {
  const taught = new Set(openQuestions.map((question) => question.concept_id));
  const lessonFinished = new Set(openQuestions.filter((question) => question.lessons.lesson_progress.some((progress) => progress.completed_at)).map((question) => question.concept_id));
  const isLearned = (concept: string) => lessonFinished.has(concept) && ["Solid", "Mastered"].includes(masteryLevel(states[concept]));
  const isUntaught = (concept: string) => !taught.has(concept) && masteryLevel(states[concept]) === "New";
  return new Set(Object.keys(prereqs).filter((concept) => prereqs[concept].length > 0 && isUntaught(concept) && prereqs[concept].every(isLearned)));
}

export async function stretchItems(db: SupabaseClient, userId: string, openQuestions: OpenQuestion[]): Promise<StretchItem[]> {
  const learn = db.schema("learn");
  const [prereqs, stateRows, enrollments] = await Promise.all([
    prereqMap(db),
    allRows<ConceptState & { concept_id: string }>("mastery lookup", (from, to) =>
      learn.from("concept_state").select("concept_id, mastery, evidence_count, due").eq("user_id", userId).order("concept_id").range(from, to)),
    allRows<{ pathway_id: string }>("enrolment lookup", (from, to) =>
      learn.from("enrollments").select("pathway_id").eq("user_id", userId).order("pathway_id").range(from, to)),
  ]);
  const frontier = frontierConcepts(prereqs, { states: Object.fromEntries(stateRows.map((state) => [state.concept_id, state])), openQuestions });
  if (!frontier.size || !enrollments.length) return [];
  const lessonTasks = await allRows<StretchItem & { lessons: { title: string } }>("stretch question lookup", (from, to) =>
    learn.from("exercises").select("id, slug, concept_id, lessons!inner(pathway_id, title)").eq("kind", "check").in("format", RULE_GRADED_FORMATS)
      .in("lessons.pathway_id", enrollments.map((enrollment) => enrollment.pathway_id)).order("id").range(from, to).overrideTypes<(StretchItem & { lessons: { title: string } })[], { merge: false }>());
  return lessonTasks.filter((task) => frontier.has(task.concept_id) && !taskOfCase(task.slug) && !isCheckpoint(task.lessons));
}
