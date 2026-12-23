import type { SupabaseClient } from "@supabase/supabase-js";
import { IN_BATCH, readAll, readIn } from "./paginate";
import type { ContentTree } from "./load";
import { toTask } from "./task";
import { exerciseSlug, stageOf, type Exercise } from "./schema";

export type PublishReport = { upserted: Record<string, number> };
export type PublishPlan = {
  counts: Record<string, number>;
  orphans: string[]; // slugs with learner data that the files no longer contain
  toDraft: string[]; // missing lessons without learner data
  toDelete: string[]; // missing exercises without attempts
};

type Row = Record<string, unknown>;

const batches = <T>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));
const ok = <T>(r: { data: T; error: { message: string } | null }, what: string): T => {
  if (r.error) throw new Error(`publish: ${what}: ${r.error.message}`);
  return r.data;
};

const KEYS = "abcdef";
/** Each format's own columns. Every row sets them all, so changing a question's format leaves nothing stale. */
function answerColumns(e: Exercise, slug: string): Row {
  const none = { format: e.format, rubric: null, options: null, unit: null, answer_key: null };
  if (e.format === "text") return { ...none, rubric: e.rubric };
  if (e.format === "numeric") return { ...none, unit: e.unit ?? null, answer_key: { value: e.answer, tolerance: e.tolerance } };
  if (e.format !== "choice") {
    const { data, solution } = toTask(e, slug);
    return { ...none, options: data, answer_key: { solution } };
  }
  return {
    ...none,
    options: e.options.map((o, i) => ({ key: KEYS[i], text: o.text })),
    answer_key: {
      correct: KEYS[e.options.findIndex((o) => o.correct)],
      notes: Object.fromEntries(e.options.flatMap((o, i) => (o.note ? [[KEYS[i], o.note]] : []))),
    },
  };
}

/** Read-only: what a publish would change, including the orphan check. Used before any write. */
export async function plan(tree: ContentTree, db: SupabaseClient): Promise<PublishPlan> {
  // a wrong or partial content root would otherwise draft every curated lesson
  if (tree.lessons.length === 0) throw new Error("empty_content: the content tree has no lessons (wrong content root?)");
  const learn = db.schema("learn");
  const fileLessons = new Set(tree.lessons.map((l) => l.slug));
  const fileExercises = new Set(tree.lessons.flatMap((l) => l.exercises.map((e) => exerciseSlug(l.slug, e.key))));

  // only curated pathways are managed by files
  const pws = await readAll<{ id: string }>((f, t) => learn.from("pathways").select("id").is("owner_id", null).order("id").range(f, t), "read pathways");
  const lessons = await readIn<{ id: string; slug: string; status: string }>(pws.map((p) => p.id),
    (b, f, t) => learn.from("lessons").select("id, slug, status").in("pathway_id", b).order("id").range(f, t), "read lessons");
  const exercises = await readIn<{ id: string; slug: string; lesson_id: string }>(lessons.map((l) => l.id),
    (b, f, t) => learn.from("exercises").select("id, slug, lesson_id").in("lesson_id", b).order("id").range(f, t), "read exercises");
  const attempted = new Set((await readIn<{ id: string; exercise_id: string }>(exercises.map((e) => e.id),
    (b, f, t) => learn.from("attempts").select("id, exercise_id").in("exercise_id", b).order("id").range(f, t), "read attempts")).map((a) => a.exercise_id));
  const progressed = new Set((await readIn<{ lesson_id: string; user_id: string }>(lessons.map((l) => l.id),
    (b, f, t) => learn.from("lesson_progress").select("lesson_id, user_id").in("lesson_id", b).order("lesson_id").order("user_id").range(f, t), "read progress")).map((p) => p.lesson_id));

  const orphans: string[] = [];
  const toDraft: string[] = [];
  const toDelete: string[] = [];
  for (const l of lessons) {
    if (fileLessons.has(l.slug) || l.status !== "published") continue;
    const exIds = exercises.filter((e) => e.lesson_id === l.id).map((e) => e.id);
    if (progressed.has(l.id) || exIds.some((id) => attempted.has(id))) orphans.push(l.slug);
    else toDraft.push(l.slug);
  }
  const byId = new Map(lessons.map((l) => [l.id, l.slug]));
  for (const e of exercises) {
    // exercises of lessons missing from the files stay with their (drafted) lesson
    if (fileExercises.has(e.slug) || !fileLessons.has(byId.get(e.lesson_id)!)) continue;
    if (attempted.has(e.id)) orphans.push(e.slug);
    else toDelete.push(e.slug);
  }
  const counts = {
    subjects: tree.subjects.length, sources: tree.sources.length, concepts: tree.concepts.length,
    pathways: tree.pathways.length, lessons: tree.lessons.length,
    exercises: fileExercises.size, lessonsToDraft: toDraft.length, exercisesToDelete: toDelete.length,
  };
  return { counts, orphans, toDraft, toDelete };
}

export const samePlan = (a: PublishPlan, b: PublishPlan) =>
  JSON.stringify([a.counts, [...a.orphans].sort(), [...a.toDraft].sort(), [...a.toDelete].sort()]) ===
  JSON.stringify([b.counts, [...b.orphans].sort(), [...b.toDraft].sort(), [...b.toDelete].sort()]);

// Writes are not transactional: if a publish fails midway, resume by re-running it (every write is an idempotent upsert).
export async function publish(
  tree: ContentTree, db: SupabaseClient,
  opts: { allowDraft?: boolean; expectPlan?: PublishPlan } = {},
): Promise<PublishReport> {
  const learn = db.schema("learn");
  // every check runs before any write, so a throw leaves nothing half-done
  const p = await plan(tree, db);
  if (p.orphans.length) throw new Error(`orphan_slug: ${p.orphans.join(", ")} has learner data but is missing from the content files`);
  if (opts.expectPlan && !samePlan(opts.expectPlan, p)) throw new Error("plan_changed: the database changed since the plan was confirmed; nothing was written");
  if (p.toDraft.length && !opts.allowDraft) throw new Error(`draft_requires_flag: would draft ${p.toDraft.join(", ")}; pass allowDraft (--allow-draft) to confirm`);

  const upsert = async (table: string, rows: Row[], onConflict: string): Promise<Row[]> => {
    const out: Row[] = [];
    for (const b of batches(rows, IN_BATCH)) out.push(...(ok(await learn.from(table).upsert(b, { onConflict }).select(), `upsert ${table}`) as Row[]));
    return out;
  };
  const ids = (rows: Row[], key = "slug") => new Map(rows.map((r) => [r[key] as string, r.id as string]));
  const upserted: Record<string, number> = {};

  const subjects = ids(await upsert("subjects", tree.subjects.map((s) => ({ slug: s.slug, name: s.name })), "slug"));
  upserted.subjects = tree.subjects.length;
  const sourceRows = await upsert("sources", tree.sources.map((s) => ({
    slug: s.slug, title: s.title, authors: s.authors ?? null, publisher: s.publisher ?? null, license: s.license,
    url: s.url ?? null, attribution: s.attribution ?? null, ai_allowed: s.ai_allowed,
  })), "slug");
  const sources = ids(sourceRows);
  upserted.sources = tree.sources.length;

  const concepts = ids(await upsert("concepts", tree.concepts.map((c) => ({
    slug: c.slug, name: c.name, definition: c.definition ?? null, subject_id: subjects.get(c.subject),
  })), "slug"));
  upserted.concepts = tree.concepts.length;
  const cids = [...concepts.values()];
  for (const b of batches(cids, IN_BATCH)) ok(await learn.from("concept_prereqs").delete().in("concept_id", b), "reset prereqs");
  const prereqs = tree.concepts.flatMap((c) => c.prereqs.map((q) => ({ concept_id: concepts.get(c.slug), prereq_id: concepts.get(q) })));
  await upsert("concept_prereqs", prereqs, "concept_id,prereq_id");

  const pathways = ids(await upsert("pathways", tree.pathways.map((w) => ({
    slug: w.slug, title: w.title, objectives: w.objectives, subject_id: subjects.get(w.subject),
    source_id: sources.get(w.source), owner_id: null, kind: "curated",
  })), "slug"));
  upserted.pathways = tree.pathways.length;

  const lessons = ids(await upsert("lessons", tree.lessons.map((l) => ({
    slug: l.slug, pathway_id: pathways.get(l.pathway), position: l.position, title: l.title,
    objectives: l.objectives, sections: l.sections, status: "published",
  })), "slug"));
  upserted.lessons = tree.lessons.length;

  const lids = [...lessons.values()];
  for (const b of batches(lids, IN_BATCH)) ok(await learn.from("lesson_concepts").delete().in("lesson_id", b), "reset lesson_concepts");
  await upsert("lesson_concepts", tree.lessons.flatMap((l) => l.concepts.map((c) => ({ lesson_id: lessons.get(l.slug), concept_id: concepts.get(c) }))), "lesson_id,concept_id");

  const exRows = tree.lessons.flatMap((l) => l.exercises.map((e) => ({
    slug: exerciseSlug(l.slug, e.key), lesson_id: lessons.get(l.slug), concept_id: concepts.get(e.concept),
    kind: e.kind, stage: stageOf(e), dimension: e.dimension, prompt: e.prompt, reference_answer: e.reference_answer, difficulty: e.difficulty,
    ...answerColumns(e, exerciseSlug(l.slug, e.key)),
  })));
  await upsert("exercises", exRows, "slug");
  upserted.exercises = exRows.length;

  for (const b of batches(p.toDelete, IN_BATCH)) ok(await learn.from("exercises").delete().in("slug", b), "delete exercises");
  for (const b of batches(p.toDraft, IN_BATCH)) ok(await learn.from("lessons").update({ status: "draft" }).in("slug", b), "draft lessons");
  return { upserted };
}
