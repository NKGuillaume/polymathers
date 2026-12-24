import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Question } from "@/lib/assess/session";
import { TASK_FORMATS } from "@/lib/content/task";
import { allRows } from "@/lib/supabase/all";
import { findWeak } from "@/lib/weak";

type Turn = "weak" | "due" | "any";
export const MIX: Turn[] = ["due", "weak", "any", "weak", "due", "weak", "any", "weak", "due", "weak"];
const ORDER: Turn[] = ["weak", "due", "any"];

export type PracticeItem = { id: string; slug: string; kind: string; concept_id: string | null; lessons: { slug: string; title: string; lesson_progress: { completed_at: string | null }[] } };
export type PracticeQuestion = PracticeItem & Pick<Question, "format" | "prompt" | "options" | "unit">;

const ITEM = "id, slug, kind, concept_id, lessons!inner(slug, title, pathways!inner(id), lesson_progress!inner(completed_at))";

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
  allowed<PracticeQuestion>(db, userId, `format, prompt, options, unit, ${ITEM}`, slugs);

type Wanted = Record<"weak" | "due", ReadonlySet<string>>;

export function pick<T extends Pick<PracticeItem, "id" | "slug" | "concept_id">>(pool: T[], seen: string[], count: number, wanted: Wanted = { weak: new Set(), due: new Set() }, random = Math.random): { picked: T[]; seen: string[] } {
  const picked: T[] = [];
  const special = new Set(pool.filter((q) => wanted.weak.has(q.id) || wanted.due.has(q.id)).map((q) => q.concept_id));
  let round = [...seen];
  let last = pool.find((q) => q.slug === seen.at(-1));
  while (pool.length && picked.length < count) {
    let left = pool.filter((q) => !round.includes(q.slug));
    if (!left.length) {
      round = [];
      left = pool.length > 1 ? pool.filter((q) => q !== last) : pool;
    }
    const of: Record<Turn, () => T[]> = {
      weak: () => left.filter((q) => wanted.weak.has(q.id)),
      due: () => left.filter((q) => wanted.due.has(q.id) && !picked.some((p) => p.concept_id === q.concept_id)),
      any: () => left.filter((q) => !special.has(q.concept_id)),
    };
    const turns = ORDER.slice(ORDER.indexOf(MIX[picked.length % MIX.length]));
    const among = turns.map((t) => of[t]()).find((x) => x.length) ?? left;
    const others = among.filter((q) => q.concept_id !== last?.concept_id);
    const crowded = others.filter((q) => among.filter((x) => x.concept_id === q.concept_id).length * 2 > among.length);
    const from = [crowded, others, among].find((x) => x.length)!;
    last = from[Math.floor(random() * from.length)];
    picked.push(last);
    round.push(last.slug);
  }
  return { picked, seen: round };
}

export async function drawPractice(db: SupabaseClient, userId: string, seen: string[], count: number): Promise<{ questions: (PracticeQuestion & { why: "weak" | "due" | null })[]; seen: string[] }> {
  const pool = await allowed(db, userId, ITEM);
  const [weak, late] = pool.length ? await Promise.all([findWeak(db, userId, pool), overdue(db, userId)]) : [new Set<string>(), new Set<string>()];
  const due = new Set(pool.filter((q) => q.kind === "end_check" && q.concept_id && late.has(q.concept_id)).map((q) => q.id));
  const draw = pick(pool, seen, count, { weak, due });
  const full = draw.picked.length ? await practiceQuestions(db, userId, draw.picked.map((q) => q.slug)) : [];
  const why = (id: string) => (weak.has(id) ? "weak" : due.has(id) ? "due" : null);
  return { questions: draw.picked.flatMap((p) => full.filter((q) => q.slug === p.slug).map((q) => ({ ...q, why: why(q.id) }))), seen: draw.seen };
}

export async function overdue(db: SupabaseClient, userId: string, now = new Date()): Promise<Set<string>> {
  const rows = await allRows<{ concept_id: string }>("due review lookup", (from, to) =>
    db.schema("learn").from("concept_state").select("concept_id").eq("user_id", userId).lte("due", now.toISOString()).order("concept_id").range(from, to));
  return new Set(rows.map((r) => r.concept_id));
}
