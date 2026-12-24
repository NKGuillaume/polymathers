import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { TaskData } from "@/lib/content/task";
import type { Stage } from "@/lib/content/schema";
import { allRows } from "@/lib/supabase/all";
import { nextItem, outcome, PASS, type EngineInput, type Item, type Outcome, type Reason } from "./engine";
import { startRungs, weakSettings, type Past } from "./level";

export const REVIEW_MIN = 5;
export const REVIEW_MAX = 10;

export type Assessment = { id: string; lesson_id: string | null; concepts: string[]; prior: Record<string, number>; started_at: string; finished_at: string | null; outcome: Outcome | null };
export type Option = { key: string; text: string };
export type Question = Item & { slug: string; prompt: string; options: Option[] | TaskData | null; unit: string | null };
export type Turn = { answered: number; next: { question: Question; reason: Reason } | null; outcome: Outcome };

const COLS = "id, lesson_id, concepts, prior, started_at, finished_at, outcome";
type Res<T> = { data: T; error: { message: string } | null };
const ok = <T>(r: Res<T>, what: string): NonNullable<T> => {
  if (r.error || r.data === null) throw new Error(`${what} failed: ${r.error?.message ?? "no data"}`);
  return r.data as NonNullable<T>;
};

export async function prereqMap(db: SupabaseClient): Promise<Record<string, string[]>> {
  const rows = await allRows<{ concept_id: string; prereq_id: string }>("prerequisite lookup", (from, to) =>
    db.schema("learn").from("concept_prereqs").select("concept_id, prereq_id").order("concept_id").order("prereq_id").range(from, to));
  const map: Record<string, string[]> = {};
  for (const r of rows) (map[r.concept_id] ??= []).push(r.prereq_id);
  return map;
}

export function linksOf(concepts: string[], prereqs: Record<string, string[]>): Record<string, string[]> {
  const builtOn = (concept: string) => Object.keys(prereqs).filter((other) => prereqs[other].includes(concept));
  return Object.fromEntries(concepts.map((concept) => [concept, [...new Set([...builtOn(concept), ...(prereqs[concept] ?? [])])]]));
}

export async function openAssessment(db: SupabaseClient, userId: string, lessonId: string | null): Promise<Assessment | null> {
  const q = db.schema("learn").from("assessments").select(COLS).eq("user_id", userId).is("finished_at", null);
  const { data, error } = await (lessonId ? q.eq("lesson_id", lessonId) : q.is("lesson_id", null)).maybeSingle();
  if (error) throw new Error(`assessment lookup failed: ${error.message}`);
  return data as Assessment | null;
}

export async function lastFinished(db: SupabaseClient, userId: string, lessonId: string): Promise<Assessment | null> {
  const { data, error } = await db.schema("learn").from("assessments").select(COLS).eq("user_id", userId).eq("lesson_id", lessonId)
    .not("finished_at", "is", null).order("finished_at", { ascending: false }).limit(1).maybeSingle();
  if (error) throw new Error(`assessment lookup failed: ${error.message}`);
  return data as Assessment | null;
}

export async function start(admin: SupabaseClient, userId: string, lessonId: string | null, concepts: string[]): Promise<Assessment> {
  const existing = await openAssessment(admin, userId, lessonId);
  if (existing) return existing;
  const prereqs = await prereqMap(admin);
  const around = [...new Set([...concepts, ...concepts.flatMap((c) => prereqs[c] ?? [])])];
  const learn = admin.schema("learn");
  const states = ok(await learn.from("concept_state").select("concept_id, mastery").eq("user_id", userId).in("concept_id", around), "mastery lookup");
  const prior = Object.fromEntries(states.map((s) => [s.concept_id as string, Number(s.mastery)]));
  const depth = (c: string, path: string[] = []): number =>
    path.includes(c) ? 0 : Math.max(0, ...(prereqs[c] ?? []).filter((p) => concepts.includes(p)).map((p) => 1 + depth(p, [...path, c])));
  const order = lessonId ? concepts.toSorted((x, y) => depth(x) - depth(y)) : concepts;
  const { data, error } = await learn.from("assessments").insert({ user_id: userId, lesson_id: lessonId, concepts: order, prior }).select(COLS).single();
  if (!error) return data as Assessment;
  const winner = error.code === "23505" ? await openAssessment(admin, userId, lessonId) : null;
  if (!winner) throw new Error(`assessment start failed: ${error.message}`);
  return winner;
}

export async function turn(db: SupabaseClient, userId: string, a: Assessment): Promise<Turn> {
  const learn = db.schema("learn");
  const [enrolled, prereqs, lesson] = await Promise.all([
    learn.from("enrollments").select("pathway_id").eq("user_id", userId),
    prereqMap(db),
    a.lesson_id ? learn.from("lessons").select("pathway_id, position").eq("id", a.lesson_id).single() : null,
  ]);
  const at = lesson && ok(lesson, "lesson lookup");
  const links = a.lesson_id ? {} : linksOf(a.concepts, prereqs);
  const wanted = [...new Set([...a.concepts, ...a.concepts.flatMap((concept) => links[concept] ?? prereqs[concept] ?? [])])];
  const inPathways = learn
    .from("exercises")
    .select("id, slug, concept_id, stage, setting, format, difficulty, prompt, options, unit, lessons!inner(pathway_id, position)")
    .eq("kind", "end_check")
    .eq("lessons.status", "published")
    .in("concept_id", wanted)
    .in("lessons.pathway_id", ok(enrolled, "enrolment lookup").map((e) => e.pathway_id));
  const rows = ok(await (at ? inPathways.eq("lessons.pathway_id", at.pathway_id).lte("lessons.position", at.position) : inPathways), "question lookup");
  const bank: Question[] = rows.map((r) => ({
    id: r.id, slug: r.slug, conceptId: r.concept_id, stage: (r.stage ?? "apply") as Stage, setting: r.setting, format: r.format, difficulty: r.difficulty ?? 2,
    prompt: r.prompt, options: r.options, unit: r.unit,
  }));

  const tries = ok(await learn.from("attempts")
    .select("exercise_id, assessment_id, status, score, helped, created_at, exercises!inner(concept_id, stage, setting, kind, lessons!inner(status))")
    .eq("user_id", userId).eq("exercises.kind", "end_check").in("exercises.concept_id", wanted).eq("exercises.lessons.status", "published")
    .order("created_at", { ascending: false }).order("id").limit(1000), "answer lookup").reverse();
  const past = tries.flatMap((t): Past[] => {
    const e = t.exercises as unknown as { concept_id: string; stage: Stage | null; setting: string | null };
    return t.assessment_id === a.id || t.status !== "graded" ? [] : [{ conceptId: e.concept_id, stage: e.stage ?? "apply", score: Number(t.score), meeting: t.assessment_id, setting: e.setting, helped: t.helped }];
  });
  const lastSeen: Record<string, number> = {};
  for (const t of tries) if (t.assessment_id !== a.id) lastSeen[t.exercise_id] = Date.parse(t.created_at);
  const input: EngineInput = {
    mode: a.lesson_id ? "recall" : "review",
    targets: a.concepts,
    bank,
    answers: tries.filter((t) => t.assessment_id === a.id).map((t) => ({ itemId: t.exercise_id, score: t.status === "graded" ? Number(t.score) : null })),
    prior: a.prior,
    start: startRungs(past, PASS),
    weak: weakSettings(past, PASS),
    prereqs,
    links,
    lastSeen,
  };
  const n = nextItem(input);
  return { answered: input.answers.length, next: n && { question: n.item as Question, reason: n.reason }, outcome: outcome(input) };
}

export type Due = { concepts: string[]; dueCount: number; nextDue: string | null };

export async function dueConcepts(db: SupabaseClient, userId: string, now = new Date()): Promise<Due> {
  const rows = ok(await db.schema("learn").from("concept_state").select("concept_id, due, concepts!inner(exercises!inner(lessons!inner()))").eq("user_id", userId).not("due", "is", null)
    .eq("concepts.exercises.kind", "end_check").eq("concepts.exercises.lessons.status", "published")
    .order("due").limit(200), "review lookup");
  const dueCount = rows.filter((r) => Date.parse(r.due) <= now.getTime()).length;
  return {
    concepts: rows.slice(0, Math.min(REVIEW_MAX, Math.max(REVIEW_MIN, dueCount))).map((r) => r.concept_id),
    dueCount,
    nextDue: rows[dueCount]?.due ?? null,
  };
}
