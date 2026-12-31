import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Question } from "@/lib/assess/session";
import { isCheckpoint, taskOfCase } from "@/lib/content/schema";
import { RULE_GRADED_FORMATS } from "@/lib/content/task";
import { stretchItems } from "@/lib/stretch";
import { allRows } from "@/lib/supabase/all";
import { findWeak } from "@/lib/weak";

type Turn = "weak" | "due" | "any" | "stretch";
export const MIX: Turn[] = ["due", "weak", "any", "weak", "due", "weak", "stretch", "weak", "due", "weak"];
const ORDER: Exclude<Turn, "stretch">[] = ["weak", "due", "any"];

export type PracticeItem = { id: string; slug: string; kind: string; concept_id: string | null; lessons: { slug: string; title: string; lesson_progress: { completed_at: string | null }[] } };
type Shown = Pick<Question, "format" | "prompt" | "options" | "unit">;
export type PracticeQuestion = PracticeItem & Shown;
export type Why = "weak" | "due" | "stretch" | null;
export type DrawnQuestion = Omit<PracticeItem, "lessons"> & Shown & { lessons: Pick<PracticeItem["lessons"], "slug" | "title">; why: Why };

const ITEM = "id, slug, kind, concept_id, lessons!inner(slug, title, pathways!inner(id), lesson_progress!inner(completed_at))";

export const unspoiled = (q: PracticeItem) => (q.kind === "check" && !taskOfCase(q.slug) && !isCheckpoint(q.lessons)) || q.lessons.lesson_progress.some((p) => p.completed_at);

async function allowed<T extends PracticeItem>(db: SupabaseClient, userId: string, cols: string, slugs?: string[]): Promise<T[]> {
  const rows = await allRows<T>("practice lookup", (from, to) => {
    const q = db.schema("learn").from("exercises").select(cols).in("kind", ["check", "end_check"]).in("format", RULE_GRADED_FORMATS)
      .eq("lessons.lesson_progress.user_id", userId);
    return (slugs ? q.in("slug", slugs) : q).order("id").range(from, to).overrideTypes<T[], { merge: false }>();
  });
  return rows.filter(unspoiled);
}

export const practiceQuestions = (db: SupabaseClient, userId: string, slugs: string[]) =>
  allowed<PracticeQuestion>(db, userId, `format, prompt, options, unit, ${ITEM}`, slugs);

type Wanted = Record<"weak" | "due", ReadonlySet<string>>;

export function pick<T extends Pick<PracticeItem, "id" | "slug" | "concept_id">>(pool: T[], seen: string[], count: number, wanted: Wanted = { weak: new Set(), due: new Set() }, stretch: T[] = [], random = Math.random): { picked: T[]; seen: string[] } {
  const picked: T[] = [];
  const special = new Set(pool.filter((q) => wanted.weak.has(q.id) || wanted.due.has(q.id)).map((q) => q.concept_id));
  let round = [...seen];
  let last = [...pool, ...stretch].find((q) => q.slug === seen.at(-1));
  while (pool.length && picked.length < count) {
    let left = pool.filter((q) => !round.includes(q.slug));
    if (!left.length) {
      round = [];
      left = pool.length > 1 ? pool.filter((q) => q !== last) : pool;
    }
    const of: Record<(typeof ORDER)[number], () => T[]> = {
      weak: () => left.filter((q) => wanted.weak.has(q.id)),
      due: () => left.filter((q) => wanted.due.has(q.id) && !picked.some((p) => p.concept_id === q.concept_id)),
      any: () => left.filter((q) => !special.has(q.concept_id)),
    };
    const turn = MIX[picked.length % MIX.length];
    const newChallenges = turn === "stretch" ? stretch.filter((question) => !round.includes(question.slug)) : [];
    const turns = ORDER.slice(ORDER.indexOf(turn === "stretch" ? "any" : turn));
    const among = newChallenges.length ? newChallenges : turns.map((t) => of[t]()).find((x) => x.length) ?? left;
    const others = among.filter((q) => q.concept_id !== last?.concept_id);
    const crowded = others.filter((q) => among.filter((x) => x.concept_id === q.concept_id).length * 2 > among.length);
    const from = [crowded, others, among].find((x) => x.length)!;
    last = from[Math.floor(random() * from.length)];
    picked.push(last);
    round.push(last.slug);
  }
  return { picked, seen: round };
}

async function challengeQuestions(db: SupabaseClient, slugs: string[]): Promise<Omit<DrawnQuestion, "why">[]> {
  if (!slugs.length) return [];
  const { data, error } = await db.schema("learn").from("exercises").select("id, slug, kind, concept_id, format, prompt, options, unit, lessons!inner(slug, title)")
    .in("slug", slugs).overrideTypes<Omit<DrawnQuestion, "why">[], { merge: false }>();
  if (error) throw new Error(`stretch question lookup failed: ${error.message}`);
  return data;
}

export async function drawPractice(db: SupabaseClient, userId: string, seen: string[], count: number): Promise<{ questions: DrawnQuestion[]; seen: string[] }> {
  const pool = await allowed(db, userId, ITEM);
  if (!pool.length) return { questions: [], seen };
  const [weak, late, stretch] = await Promise.all([findWeak(db, userId, pool), overdue(db, userId), stretchItems(db, userId, pool)]);
  const due = new Set(pool.filter((question) => question.kind === "end_check" && question.concept_id && late.has(question.concept_id)).map((question) => question.id));
  const challenges = new Set(stretch.map((question) => question.slug));
  const draw = pick<Pick<PracticeItem, "id" | "slug" | "concept_id">>(pool, seen, count, { weak, due }, stretch);
  const [practice, stretched] = await Promise.all([
    practiceQuestions(db, userId, draw.picked.flatMap((question) => (challenges.has(question.slug) ? [] : question.slug))),
    challengeQuestions(db, draw.picked.flatMap((question) => (challenges.has(question.slug) ? question.slug : []))),
  ]);
  const full = [...practice, ...stretched];
  const whyShown = (question: { id: string; slug: string }): Why => (challenges.has(question.slug) ? "stretch" : weak.has(question.id) ? "weak" : due.has(question.id) ? "due" : null);
  return { questions: draw.picked.flatMap((picked) => full.filter((question) => question.slug === picked.slug).map((question) => ({ ...question, why: whyShown(question) }))), seen: draw.seen };
}

export async function overdue(db: SupabaseClient, userId: string, now = new Date()): Promise<Set<string>> {
  const rows = await allRows<{ concept_id: string }>("due review lookup", (from, to) =>
    db.schema("learn").from("concept_state").select("concept_id").eq("user_id", userId).lte("due", now.toISOString()).order("concept_id").range(from, to));
  return new Set(rows.map((r) => r.concept_id));
}
