import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { PASS } from "@/lib/assess/engine";
import { allRows } from "@/lib/supabase/all";
import { dayIn } from "@/lib/time";

export const COLD_SOLVES = 2;

type InPool = { id: string; concept_id: string | null };
export type Answered = { exercise_id: string; concept_id: string | null; score: number; helped: boolean; practice: boolean; created_at: string };

export function weakQuestions(pool: InPool[], answers: Answered[], dayOf: (at: string) => string, today: string): Set<string> {
  const questions = Map.groupBy(pool.filter((q) => q.concept_id), (q) => q.concept_id!);
  const weak = new Map<string, { days: Set<string>; solved: Set<string> }>();
  for (const a of answers.toSorted((x, y) => Date.parse(x.created_at) - Date.parse(y.created_at))) {
    if (!a.concept_id) continue;
    if (a.score < PASS) {
      weak.set(a.concept_id, { days: new Set(), solved: new Set() });
      continue;
    }
    const w = weak.get(a.concept_id);
    if (!w || a.helped || !a.practice) continue;
    const day = dayOf(a.created_at);
    const only = questions.get(a.concept_id)?.length === 1;
    if (w.days.has(day) || (w.solved.has(a.exercise_id) && !only)) continue;
    w.days.add(day);
    w.solved.add(a.exercise_id);
    if (w.days.size === COLD_SOLVES) weak.delete(a.concept_id);
  }
  return new Set([...weak].flatMap(([concept, w]) => {
    const own = questions.get(concept) ?? [];
    if (w.days.has(today)) return [];
    const fresh = own.filter((q) => !w.solved.has(q.id));
    return (fresh.length ? fresh : own).map((q) => q.id);
  }));
}

export async function findWeak(db: SupabaseClient, userId: string, pool: InPool[], now = new Date()): Promise<Set<string>> {
  const learn = db.schema("learn");
  type Row = { exercise_id: string; score: number | string; helped: boolean; created_at: string; exercises: { concept_id: string | null } };
  const [tz, checkpoints, practice] = await Promise.all([
    timezone(db, userId),
    allRows<Row>("missed answers lookup", (from, to) =>
      learn.from("attempts").select("exercise_id, score, helped, created_at, exercises!inner(concept_id)").eq("user_id", userId).eq("status", "graded")
        .not("assessment_id", "is", null).lt("score", PASS).order("created_at").order("id").range(from, to).overrideTypes<Row[], { merge: false }>()),
    allRows<Row>("practice answers lookup", (from, to) =>
      learn.from("practice_answers").select("exercise_id, score, helped, created_at, exercises!inner(concept_id)").eq("user_id", userId)
        .order("created_at").order("id").range(from, to).overrideTypes<Row[], { merge: false }>()),
  ]);
  const read = (rows: Row[], practice: boolean) => rows.map((r): Answered => ({ ...r, concept_id: r.exercises.concept_id, score: Number(r.score), practice }));
  return weakQuestions(pool, [...read(checkpoints, false), ...read(practice, true)], (at) => dayIn(tz, new Date(at)), dayIn(tz, now));
}

export async function openedToday(db: SupabaseClient, userId: string, lessonSlug: string, now = new Date()): Promise<boolean> {
  const [tz, { data, error }] = await Promise.all([
    timezone(db, userId),
    db.schema("learn").from("lesson_progress").select("opened_at, lessons!inner(slug)").eq("user_id", userId).eq("lessons.slug", lessonSlug).maybeSingle(),
  ]);
  if (error) throw new Error(`lesson opening lookup failed: ${error.message}`);
  return !!data?.opened_at && dayIn(tz, new Date(data.opened_at)) === dayIn(tz, now);
}

async function timezone(db: SupabaseClient, userId: string): Promise<string | undefined> {
  const { data, error } = await db.schema("learn").from("profiles").select("timezone").eq("user_id", userId).maybeSingle();
  if (error) throw new Error(`time zone lookup failed: ${error.message}`);
  return data?.timezone;
}
