import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Question } from "@/lib/assess/session";
import { TASK_FORMATS } from "@/lib/content/task";
import { allRows } from "@/lib/supabase/all";

export type PracticeItem = { slug: string; kind: string; concept_id: string | null; lessons: { slug: string; title: string; lesson_progress: { completed_at: string | null }[] } };
export type PracticeQuestion = PracticeItem & Pick<Question, "id" | "format" | "prompt" | "options" | "unit">;

const ITEM = "slug, kind, concept_id, lessons!inner(slug, title, pathways!inner(id), lesson_progress!inner(completed_at))";

export const unspoiled = (q: PracticeItem) => q.kind === "check" || q.lessons.lesson_progress.some((p) => p.completed_at);

async function allowed<T extends PracticeItem>(db: SupabaseClient, userId: string, cols: string, slugs?: string[]): Promise<T[]> {
  const rows = await allRows<T>("practice lookup", (from, to) => {
    const q = db.schema("learn").from("exercises").select(cols).in("kind", ["check", "end_check"]).in("format", ["choice", "numeric", ...TASK_FORMATS])
      .eq("lessons.lesson_progress.user_id", userId);
    return (slugs ? q.in("slug", slugs) : q).order("id").range(from, to).overrideTypes<T[], { merge: false }>();
  });
  return rows.filter(unspoiled);
}

export const practiceQuestions = (db: SupabaseClient, userId: string, slugs: string[]) =>
  allowed<PracticeQuestion>(db, userId, `id, format, prompt, options, unit, ${ITEM}`, slugs);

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
