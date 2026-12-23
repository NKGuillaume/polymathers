import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Question } from "@/lib/assess/session";
import { TASK_FORMATS } from "@/lib/content/task";

export type PracticeItem = { slug: string; kind: string; concept_id: string | null; lessons: { slug: string; title: string; lesson_progress: { completed_at: string | null }[] } };
export type PracticeQuestion = PracticeItem & Pick<Question, "id" | "format" | "prompt" | "options" | "unit">;

const ITEM = "slug, kind, concept_id, lessons!inner(slug, title, pathways!inner(id), lesson_progress!inner(completed_at))";

/** Recall questions join in only once their lesson's recall is finished: seen earlier, they would spoil it. */
export const unspoiled = (q: PracticeItem) => q.kind === "check" || q.lessons.lesson_progress.some((p) => p.completed_at);

/**
 * What this learner may practise: rule-graded questions from lessons they have started. `db` is the learner's own client, so
 * RLS keeps out unpublished lessons and other people's pathways, and column grants keep out the answer key.
 * shortcut: one PostgREST page, so a learner with over 1000 questions never sees the rest; page it when the catalog gets there.
 */
async function allowed<T extends PracticeItem>(db: SupabaseClient, userId: string, cols: string, slugs?: string[]): Promise<T[]> {
  const q = db.schema("learn").from("exercises").select(cols).in("kind", ["check", "end_check"]).in("format", ["choice", "numeric", ...TASK_FORMATS])
    .eq("lessons.lesson_progress.user_id", userId);
  const { data, error } = await (slugs ? q.in("slug", slugs) : q);
  if (error) throw new Error(`practice lookup failed: ${error.message}`);
  return (data as unknown as T[]).filter(unspoiled);
}

export const practiceQuestions = (db: SupabaseClient, userId: string, slugs: string[]) =>
  allowed<PracticeQuestion>(db, userId, `id, format, prompt, options, unit, ${ITEM}`, slugs);

/** Random questions, none repeated until every one has been seen. `seen` is this round so far, oldest first; the new round is returned. */
export function pick<T extends Pick<PracticeItem, "slug" | "concept_id">>(pool: T[], seen: string[], count: number, random = Math.random): { picked: T[]; seen: string[] } {
  const picked: T[] = [];
  let round = [...seen];
  let last = pool.find((q) => q.slug === seen.at(-1));
  while (pool.length && picked.length < count) {
    let left = pool.filter((q) => !round.includes(q.slug));
    if (!left.length) {
      round = [];
      left = pool.length > 1 ? pool.filter((q) => q !== last) : pool;
    }
    const others = left.filter((q) => q.concept_id !== last?.concept_id);
    // a concept holding over half of what is left has to go now, or it ends up next to itself
    const crowded = others.filter((q) => left.filter((x) => x.concept_id === q.concept_id).length * 2 > left.length);
    const from = [crowded, others, left].find((x) => x.length)!;
    last = from[Math.floor(random() * from.length)];
    picked.push(last);
    round.push(last.slug);
  }
  return { picked, seen: round };
}

export async function drawPractice(db: SupabaseClient, userId: string, seen: string[], count: number): Promise<{ questions: PracticeQuestion[]; seen: string[] }> {
  const draw = pick(await allowed(db, userId, ITEM), seen, count);
  const full = draw.picked.length ? await practiceQuestions(db, userId, draw.picked.map((q) => q.slug)) : [];
  return { questions: draw.picked.flatMap((p) => full.find((q) => q.slug === p.slug) ?? []), seen: draw.seen };
}
