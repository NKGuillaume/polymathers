import type { SupabaseClient } from "@supabase/supabase-js";
import { IN_BATCH, readAll, readIn } from "./paginate";
import type { ContentTree } from "./load";
import { toTask } from "./task";
import { exerciseSlug, stageOf, type Exercise } from "./schema";

export type PublishReport = { upserted: Record<string, number> };
export type PublishPlan = {
  counts: Record<string, number>;
  orphans: string[];
  toDraft: string[];
  toDelete: string[];
};

type Row = Record<string, unknown>;

const SLUGS_PER_REQUEST = 50;
const IDS_PER_DELETE = 100;
const batches = <T>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));
const ok = <T>(r: { data: T; error: { message: string } | null }, what: string): T => {
  if (r.error) throw new Error(`publish: ${what}: ${r.error.message}`);
  return r.data;
};

const KEYS = "abcdef";
function answerColumns(e: Exercise, slug: string): Row {
  const none = { format: e.format, rubric: null, options: null, unit: null, answer_key: null };
  if (e.format === "text") return { ...none, rubric: e.rubric };
  if (e.format === "numeric") return { ...none, unit: e.unit ?? null, answer_key: { value: e.answer, tolerance: e.tolerance } };
  if (e.format !== "choice") {
    const { data, ...key } = toTask(e, slug);
    return { ...none, options: data, answer_key: key };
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

async function answeredQuestions(db: SupabaseClient, questionIds: string[]): Promise<{ inLessons: Set<string>; inPractice: Set<string> }> {
  const answeredIn = async (table: "attempts" | "practice_answers") => {
    const answers = await readIn<{ id: string; exercise_id: string }>(questionIds,
      (batch, first, last) => db.schema("learn").from(table).select("id, exercise_id").in("exercise_id", batch).order("id").range(first, last), `read ${table}`);
    return new Set(answers.map((answer) => answer.exercise_id));
  };
  return { inLessons: await answeredIn("attempts"), inPractice: await answeredIn("practice_answers") };
}

export async function plan(tree: ContentTree, db: SupabaseClient): Promise<PublishPlan> {
  if (tree.lessons.length === 0) throw new Error("empty_content: the content tree has no lessons (wrong content root?)");
  const learn = db.schema("learn");
  const fileLessons = new Set(tree.lessons.map((l) => l.slug));
  const fileExercises = new Set(tree.lessons.flatMap((l) => l.exercises.map((e) => exerciseSlug(l.slug, e.key))));

  const pws = await readAll<{ id: string }>((f, t) => learn.from("pathways").select("id").is("owner_id", null).order("id").range(f, t), "read pathways");
  const lessons = await readIn<{ id: string; slug: string; status: string }>(pws.map((p) => p.id),
    (b, f, t) => learn.from("lessons").select("id, slug, status").in("pathway_id", b).order("id").range(f, t), "read lessons");
  const exercises = await readIn<{ id: string; slug: string; lesson_id: string }>(lessons.map((l) => l.id),
    (b, f, t) => learn.from("exercises").select("id, slug, lesson_id").in("lesson_id", b).order("id").range(f, t), "read exercises");
  const { inLessons: attempted, inPractice: practised } = await answeredQuestions(db, exercises.map((e) => e.id));
  const finished = new Set((await readIn<{ lesson_id: string; user_id: string }>(lessons.map((l) => l.id),
    (b, f, t) => learn.from("lesson_progress").select("lesson_id, user_id").in("lesson_id", b).not("completed_at", "is", null).order("lesson_id").order("user_id").range(f, t), "read progress")).map((p) => p.lesson_id));

  const orphans: string[] = [];
  const toDraft: string[] = [];
  const toDelete: string[] = [];
  for (const l of lessons) {
    if (fileLessons.has(l.slug) || l.status !== "published") continue;
    const exIds = exercises.filter((e) => e.lesson_id === l.id).map((e) => e.id);
    if (finished.has(l.id) || exIds.some((id) => attempted.has(id))) orphans.push(l.slug);
    else toDraft.push(l.slug);
  }
  const byId = new Map(lessons.map((l) => [l.id, l.slug]));
  for (const e of exercises) {
    if (fileExercises.has(e.slug) || !fileLessons.has(byId.get(e.lesson_id)!)) continue;
    if (attempted.has(e.id) || practised.has(e.id)) orphans.push(e.slug);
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

export async function publish(
  tree: ContentTree, db: SupabaseClient,
  opts: { allowDraft?: boolean; expectPlan?: PublishPlan } = {},
): Promise<PublishReport> {
  const learn = db.schema("learn");
  const p = await plan(tree, db);
  if (p.orphans.length) throw new Error(`orphan_slug: ${p.orphans.join(", ")} has learner data but is missing from the content files`);
  if (opts.expectPlan && !samePlan(opts.expectPlan, p)) throw new Error("plan_changed: the database changed since the plan was confirmed; nothing was written");
  if (p.toDraft.length && !opts.allowDraft) throw new Error(`draft_requires_flag: would draft ${p.toDraft.join(", ")}; pass allowDraft (--allow-draft) to confirm`);

  const upsert = async (table: string, rows: Row[], onConflict: string): Promise<Row[]> => {
    const out: Row[] = [];
    for (const b of batches(rows, IN_BATCH)) out.push(...(ok(await learn.from(table).upsert(b, { onConflict }).select(), `upsert ${table}`) as Row[]));
    return out;
  };
  const replaceLinks = async (table: string, owner: string, other: string, ownerIds: string[], links: string[][]) => {
    const saveLinks = () => upsert(table, links.map(([ownerId, otherId]) => ({ [owner]: ownerId, [other]: otherId })), `${owner},${other}`);
    await saveLinks();
    const wanted = new Set(links.map((link) => link.join(" ")));
    const saved = await readIn<Record<string, string>>(ownerIds, (batch, first, last) =>
      learn.from(table).select(`${owner}, ${other}`).in(owner, batch).order(owner).order(other).range(first, last).overrideTypes<Record<string, string>[], { merge: false }>(), `read ${table}`);
    const stale = Map.groupBy(saved.filter((link) => !wanted.has(`${link[owner]} ${link[other]}`)), (link) => link[owner]);
    for (const [ownerId, gone] of stale)
      for (const batch of batches(gone, IDS_PER_DELETE)) ok(await learn.from(table).delete().eq(owner, ownerId).in(other, batch.map((link) => link[other])), `remove old ${table}`);
    if (stale.size) await saveLinks();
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
  const prereqs = tree.concepts.flatMap((c) => c.prereqs.map((q) => [concepts.get(c.slug)!, concepts.get(q)!]));
  await replaceLinks("concept_prereqs", "concept_id", "prereq_id", cids, prereqs);
  const related = tree.concepts.flatMap((c) => c.related.map((r) => [concepts.get(c.slug)!, concepts.get(r)!].sort()));
  await replaceLinks("concept_links", "concept_id", "related_id", cids, related);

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

  const taught = tree.lessons.flatMap((l) => l.concepts.map((c) => [lessons.get(l.slug)!, concepts.get(c)!]));
  await replaceLinks("lesson_concepts", "lesson_id", "concept_id", [...lessons.values()], taught);

  const exRows = tree.lessons.flatMap((l) => l.exercises.map((e) => ({
    slug: exerciseSlug(l.slug, e.key), lesson_id: lessons.get(l.slug), concept_id: concepts.get(e.concept),
    kind: e.kind, stage: stageOf(e), setting: e.setting ?? null, dimension: e.dimension, prompt: e.prompt, reference_answer: e.reference_answer, difficulty: e.difficulty,
    ...answerColumns(e, exerciseSlug(l.slug, e.key)),
  })));
  await upsert("exercises", exRows, "slug");
  upserted.exercises = exRows.length;

  for (const b of batches(p.toDelete, SLUGS_PER_REQUEST)) {
    const dropped = ok(await learn.from("exercises").select("id, slug").in("slug", b), "read dropped exercises") as { id: string; slug: string }[];
    const { inLessons, inPractice } = await answeredQuestions(db, dropped.map((e) => e.id));
    const answeredSince = dropped.filter((e) => inLessons.has(e.id) || inPractice.has(e.id)).map((e) => e.slug);
    if (answeredSince.length) throw new Error(`orphan_slug: ${answeredSince.join(", ")} was answered while publishing, so it was not deleted`);
    ok(await learn.from("exercises").delete().in("slug", b), "delete exercises");
  }
  for (const b of batches(p.toDraft, SLUGS_PER_REQUEST)) ok(await learn.from("lessons").update({ status: "draft" }).in("slug", b), "draft lessons");
  return { upserted };
}
