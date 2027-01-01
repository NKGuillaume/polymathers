import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { TaskData } from "@/lib/content/task";
import { isCheckpoint, type Stage } from "@/lib/content/schema";
import { allRows } from "@/lib/supabase/all";
import { nextItem, outcome, PASS, questionsLeft, type EngineInput, type Item, type Outcome, type Reason } from "./engine";
import { startRungs, weakSettings, type Past } from "./level";

export const REVIEW_MIN = 5;
export const REVIEW_MAX = 10;

export type Assessment = { id: string; lesson_id: string | null; concepts: string[]; prior: Record<string, number>; started_at: string; finished_at: string | null; outcome: Outcome | null; test_out: boolean };
export type Option = { key: string; text: string };
export type Question = Item & { slug: string; prompt: string; options: Option[] | TaskData | null; unit: string | null };
export type Material = { prereqs: Record<string, string[]>; wanted: string[]; bank: Question[] };
export type Turn = { answered: number; expected: number; next: { question: Question; reason: Reason } | null; outcome: Outcome; material: Material };

export const COLS = "id, lesson_id, concepts, prior, started_at, finished_at, outcome, test_out";
const QUESTION_COLS = "id, slug, concept_id, stage, setting, format, difficulty, prompt, options, unit";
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

export async function start(admin: SupabaseClient, userId: string, lessonId: string | null, concepts: string[], testOut = false): Promise<Assessment> {
  const existing = await openAssessment(admin, userId, lessonId);
  if (existing?.test_out && !testOut) {
    const { error } = await admin.schema("learn").from("assessments").update({ test_out: false }).eq("id", existing.id);
    if (error) throw new Error(`assessment change failed: ${error.message}`);
    return { ...existing, test_out: false };
  }
  if (existing) return existing;
  const prereqs = await prereqMap(admin);
  const around = [...new Set([...concepts, ...concepts.flatMap((c) => prereqs[c] ?? [])])];
  const learn = admin.schema("learn");
  const states = ok(await learn.from("concept_state").select("concept_id, mastery").eq("user_id", userId).in("concept_id", around), "mastery lookup");
  const prior = Object.fromEntries(states.map((s) => [s.concept_id as string, Number(s.mastery)]));
  const depth = (c: string, path: string[] = []): number =>
    path.includes(c) ? 0 : Math.max(0, ...(prereqs[c] ?? []).filter((p) => concepts.includes(p)).map((p) => 1 + depth(p, [...path, c])));
  const order = lessonId ? concepts.toSorted((x, y) => depth(x) - depth(y)) : concepts;
  const { data, error } = await learn.from("assessments").insert({ user_id: userId, lesson_id: lessonId, concepts: order, prior, test_out: testOut }).select(COLS).single();
  if (!error) return data as Assessment;
  const winner = error.code === "23505" ? await openAssessment(admin, userId, lessonId) : null;
  if (!winner) throw new Error(`assessment start failed: ${error.message}`);
  return winner;
}

async function findMaterial(db: SupabaseClient, userId: string, a: Assessment) {
  const learn = db.schema("learn");
  const [enrolled, prereqs, lesson] = await Promise.all([
    learn.from("enrollments").select("pathway_id").eq("user_id", userId),
    prereqMap(db),
    a.lesson_id ? learn.from("lessons").select("pathway_id, position").eq("id", a.lesson_id).single() : null,
  ]);
  const at = lesson && ok(lesson, "lesson lookup");
  const wanted = [...new Set([...a.concepts, ...a.concepts.flatMap((c) => prereqs[c] ?? [])])];
  const joined = ok(enrolled, "enrolment lookup").map((e) => e.pathway_id);
  const questions = learn
    .from("exercises")
    .select(`${QUESTION_COLS}, lesson_id, lessons!inner(pathway_id, position, title)`)
    .eq("kind", "end_check")
    .eq("lessons.status", "published")
    .in("concept_id", wanted)
    .in("lessons.pathway_id", joined);
  const earlierElsewhere = async () => {
    const earlier = wanted.filter((concept) => !a.concepts.includes(concept));
    if (!at || !earlier.length) return [];
    return ok(await learn
      .from("exercises")
      .select(`${QUESTION_COLS}, lessons!inner(pathway_id, lesson_progress!inner(completed_at))`)
      .eq("kind", "end_check")
      .eq("lessons.status", "published")
      .in("concept_id", earlier)
      .in("lessons.pathway_id", joined.filter((id) => id !== at.pathway_id))
      .eq("lessons.lesson_progress.user_id", userId)
      .not("lessons.lesson_progress.completed_at", "is", null), "earlier question lookup");
  };
  const loadBank = async (): Promise<Question[]> => {
    const [here, elsewhere] = await Promise.all([at ? questions.eq("lessons.pathway_id", at.pathway_id).lte("lessons.position", at.position) : questions, earlierElsewhere()]);
    const inPathways = ok(here, "question lookup");
    const fromCheckpoint = (row: { lessons: unknown }) => isCheckpoint(row.lessons as { title: string });
    const checkpointsOwn = inPathways.filter((row) => row.lesson_id === a.lesson_id && fromCheckpoint(row));
    const coversEveryIdea = a.concepts.every((concept) => checkpointsOwn.some((row) => row.concept_id === concept));
    const askedInLessons = new Set(inPathways.filter((row) => !fromCheckpoint(row)).map((row) => row.concept_id));
    const withoutCheckpoints = inPathways.filter((row) => checkpointsOwn.includes(row) || !fromCheckpoint(row) || !askedInLessons.has(row.concept_id));
    const rows = checkpointsOwn.length && coversEveryIdea ? checkpointsOwn : [...withoutCheckpoints, ...elsewhere];
    return rows.map((r) => ({
      id: r.id, slug: r.slug, conceptId: r.concept_id, stage: (r.stage ?? "apply") as Stage, setting: r.setting, format: r.format, difficulty: r.difficulty ?? 2,
      prompt: r.prompt, options: r.options, unit: r.unit,
    }));
  };
  return { prereqs, wanted, loadBank };
}

async function practisedCheckpointQuestions(db: SupabaseClient, userId: string, concepts: string[]): Promise<{ exercise_id: string; created_at: string }[]> {
  return allRows("practised question lookup", (from, to) =>
    db.schema("learn").from("practice_answers").select("exercise_id, created_at, exercises!inner(concept_id, kind)").eq("user_id", userId)
      .eq("exercises.kind", "end_check").in("exercises.concept_id", concepts).order("created_at").order("id").range(from, to));
}

export async function turn(db: SupabaseClient, userId: string, a: Assessment, known?: Material): Promise<Turn> {
  const { prereqs, wanted, loadBank } = known ? { ...known, loadBank: async () => known.bank } : await findMaterial(db, userId, a);
  const [bank, practised, newestTries] = await Promise.all([loadBank(), practisedCheckpointQuestions(db, userId, wanted), db.schema("learn").from("attempts")
    .select("exercise_id, assessment_id, status, score, helped, round, created_at, assessments(test_out), exercises!inner(concept_id, stage, setting, kind, lessons!inner(status))")
    .eq("user_id", userId).eq("exercises.kind", "end_check").in("exercises.concept_id", wanted).eq("exercises.lessons.status", "published")
    .order("created_at", { ascending: false }).order("id").limit(1000)]);
  const tries = ok(newestTries, "answer lookup").reverse();
  const past = tries.flatMap((t): Past[] => {
    const e = t.exercises as unknown as { concept_id: string; stage: Stage | null; setting: string | null };
    return t.assessment_id === a.id || t.status !== "graded" || t.round > 1 ? [] : [{ conceptId: e.concept_id, stage: e.stage ?? "apply", score: Number(t.score), meeting: t.assessment_id, setting: e.setting, helped: t.helped, testOut: (t.assessments as unknown as { test_out: boolean } | null)?.test_out }];
  });
  const lastSeen: Record<string, number> = {};
  for (const t of [...tries.filter((t) => t.assessment_id !== a.id), ...practised]) lastSeen[t.exercise_id] = Math.max(lastSeen[t.exercise_id] ?? 0, Date.parse(t.created_at));
  const input: EngineInput = {
    mode: !a.lesson_id ? "review" : a.test_out ? "test_out" : "recall",
    targets: a.concepts,
    bank,
    answers: tries.filter((t) => t.assessment_id === a.id).map((t) => ({ itemId: t.exercise_id, score: t.status === "graded" ? Number(t.score) : null })),
    prior: a.prior,
    start: startRungs(past, PASS),
    weak: weakSettings(past, PASS),
    prereqs,
    lastSeen,
  };
  const n = nextItem(input);
  const answered = input.answers.length;
  return { answered, expected: answered + questionsLeft(input), next: n && { question: n.item as Question, reason: n.reason }, outcome: outcome(input), material: { prereqs, wanted, bank } };
}

export type Due = { upcoming: { name: string; due: string }[]; concepts: string[]; dueCount: number; nextDue: string | null };

export async function dueConcepts(db: SupabaseClient, userId: string, now = new Date()): Promise<Due> {
  const rows = ok(await db.schema("learn").from("concept_state").select("concept_id, due, concepts!inner(name, exercises!inner(lessons!inner()))").eq("user_id", userId).not("due", "is", null)
    .eq("concepts.exercises.kind", "end_check").eq("concepts.exercises.lessons.status", "published")
    .order("due").limit(200), "review lookup");
  const dueCount = rows.filter((r) => Date.parse(r.due) <= now.getTime()).length;
  return {
    concepts: rows.slice(0, Math.min(REVIEW_MAX, Math.max(REVIEW_MIN, dueCount))).map((r) => r.concept_id),
    dueCount,
    upcoming: rows.slice(dueCount).map((row) => ({ name: (row.concepts as unknown as { name: string }).name, due: row.due })),
    nextDue: rows[dueCount]?.due ?? null,
  };
}
