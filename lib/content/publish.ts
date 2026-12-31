import type { SupabaseClient } from "@supabase/supabase-js";
import { IN_BATCH, readAll, readIn } from "./paginate";
import type { ContentTree } from "./load";
import { toStepped } from "./stepped";
import { toTask } from "./task";
import { exerciseSlug, isRetired, stageOf, type Exercise } from "./schema";

export type PublishReport = { upserted: Record<string, number> };
export type PublishPlan = {
  counts: Record<string, number>;
  orphans: string[];
  toDraft: string[];
  toRetire: string[];
};

type Row = Record<string, unknown>;
type Learn = ReturnType<SupabaseClient["schema"]>;

const RETIRED_KIND: Exercise["kind"] = "exercise";

const NAMES_PER_REQUEST = 50;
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
  if (e.format === "steps") {
    const { data, parts } = toStepped(e, slug);
    return { ...none, options: data, answer_key: { parts } };
  }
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

async function readUse(learn: Learn, lessonIds: string[]) {
  const exercises = await readIn<{ id: string; slug: string; lesson_id: string; kind: string }>(lessonIds,
    (b, f, t) => learn.from("exercises").select("id, slug, lesson_id, kind").in("lesson_id", b).order("id").range(f, t), "read exercises");
  const attempted = new Set((await readIn<{ id: string; exercise_id: string }>(exercises.map((e) => e.id),
    (b, f, t) => learn.from("attempts").select("id, exercise_id").in("exercise_id", b).order("id").range(f, t), "read attempts")).map((a) => a.exercise_id));
  const finished = (await readIn<{ lesson_id: string; user_id: string }>(lessonIds,
    (b, f, t) => learn.from("lesson_progress").select("lesson_id, user_id").in("lesson_id", b).not("completed_at", "is", null).order("lesson_id").order("user_id").range(f, t), "read progress")).map((p) => p.lesson_id);
  const practised = new Set((await readIn<{ exercise_id: string }>(exercises.map((e) => e.id),
    (b, f, t) => learn.from("practice_answers").select("exercise_id").in("exercise_id", b).order("id").range(f, t), "read practice answers")).map((a) => a.exercise_id));
  const used = new Set([...finished, ...exercises.filter((e) => attempted.has(e.id) || practised.has(e.id)).map((e) => e.lesson_id)]);
  return { exercises, attempted, used };
}

export async function plan(tree: ContentTree, db: SupabaseClient): Promise<PublishPlan> {
  if (tree.lessons.some((l) => l.exercises.some((e) => e.format === "steps"))) ok(await db.schema("learn").from("attempts").select("confidence").limit(1), "steps questions need the newest migration on this database first");
  if (tree.lessons.some((l) => l.exercises.some((e) => e.format === "link"))) ok(await db.schema("learn").rpc("exercise_formats", {}, { get: true }), "link questions need the newest migration on this database first");
  if (tree.lessons.length === 0) throw new Error("empty_content: the content tree has no lessons (wrong content root?)");
  const learn = db.schema("learn");
  const docOf = new Map(tree.lessons.map((l) => [l.slug, l]));
  const fileExercises = new Set(tree.lessons.flatMap((l) => l.exercises.map((e) => exerciseSlug(l.slug, e))));

  const pws = await readAll<{ id: string }>((f, t) => learn.from("pathways").select("id").is("owner_id", null).order("id").range(f, t), "read pathways");
  const lessons = await readIn<{ id: string; slug: string; status: string }>(pws.map((p) => p.id),
    (b, f, t) => learn.from("lessons").select("id, slug, status").in("pathway_id", b).order("id").range(f, t), "read lessons");
  const { exercises, attempted, used } = await readUse(learn, lessons.map((l) => l.id));

  const orphans: string[] = [];
  const toDraft: string[] = [];
  const toRetire: string[] = [];
  for (const l of lessons) {
    if (docOf.has(l.slug)) continue;
    if (used.has(l.id)) orphans.push(l.slug);
    else if (l.status === "published") toDraft.push(l.slug);
  }
  const byId = new Map(lessons.map((l) => [l.id, l.slug]));
  for (const e of exercises) {
    if (fileExercises.has(e.slug) || e.kind === RETIRED_KIND || !docOf.has(byId.get(e.lesson_id)!)) continue;
    const lesson = docOf.get(byId.get(e.lesson_id)!)!;
    if (attempted.has(e.id) && !isRetired(e.slug, lesson)) orphans.push(e.slug);
    else toRetire.push(e.slug);
  }
  const counts = {
    subjects: tree.subjects.length, sources: tree.sources.length, concepts: tree.concepts.length,
    pathways: tree.pathways.length, lessons: tree.lessons.length,
    exercises: fileExercises.size, lessonsToDraft: toDraft.length, exercisesToRetire: toRetire.length,
  };
  return { counts, orphans, toDraft, toRetire };
}

export const samePlan = (a: PublishPlan, b: PublishPlan) =>
  JSON.stringify([a.counts, [...a.orphans].sort(), [...a.toDraft].sort(), [...a.toRetire].sort()]) ===
  JSON.stringify([b.counts, [...b.orphans].sort(), [...b.toDraft].sort(), [...b.toRetire].sort()]);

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
  const saveLinks = async (table: string, owner: string, linked: string, owners: string[], rows: Row[]) => {
    const pair = (row: Row) => `${row[owner]} ${row[linked]}`;
    const stored = await readIn<Row>(owners, (b, f, t) => learn.from(table).select("*").in(owner, b).order(owner).order(linked).range(f, t), `read ${table}`);
    const [has, wanted] = [new Set(stored.map(pair)), new Set(rows.map(pair))];
    await upsert(table, rows.filter((row) => !has.has(pair(row))), `${owner},${linked}`);
    const old = Map.groupBy(stored.filter((row) => !wanted.has(pair(row))), (row) => row[owner] as string);
    return async function dropOld() {
      for (const [id, links] of old)
        for (const b of batches(links, NAMES_PER_REQUEST)) ok(await learn.from(table).delete().eq(owner, id).in(linked, b.map((row) => row[linked] as string)), `drop old ${table}`);
      if (old.size) await upsert(table, rows, `${owner},${linked}`);
    };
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
  const prereqs = tree.concepts.flatMap((c) => c.prereqs.map((q) => ({ concept_id: concepts.get(c.slug), prereq_id: concepts.get(q) })));
  await (await saveLinks("concept_prereqs", "concept_id", "prereq_id", cids, prereqs))();
  const related = tree.concepts.flatMap((c) => c.related.map((r) => [concepts.get(c.slug)!, concepts.get(r)!].sort()));
  await (await saveLinks("concept_links", "concept_id", "related_id", cids, related.map(([concept_id, related_id]) => ({ concept_id, related_id }))))();

  const pathways = ids(await upsert("pathways", tree.pathways.map((w) => ({
    slug: w.slug, title: w.title, objectives: w.objectives, subject_id: subjects.get(w.subject),
    source_id: sources.get(w.source), owner_id: null, kind: "curated",
  })), "slug"));
  upserted.pathways = tree.pathways.length;

  const lessons = ids(await upsert("lessons", tree.lessons.map((l) => ({
    slug: l.slug, pathway_id: pathways.get(l.pathway), position: l.position, title: l.title,
    objectives: l.objectives, sections: l.sections,
  })), "slug"));
  upserted.lessons = tree.lessons.length;

  const dropOldIdeas = await saveLinks("lesson_concepts", "lesson_id", "concept_id", [...lessons.values()], tree.lessons.flatMap((l) => l.concepts.map((c) => ({ lesson_id: lessons.get(l.slug), concept_id: concepts.get(c) }))));

  const exRows = tree.lessons.flatMap((l) => l.exercises.map((e) => ({
    slug: exerciseSlug(l.slug, e), lesson_id: lessons.get(l.slug), concept_id: concepts.get(e.concept),
    kind: e.kind, stage: stageOf(e), setting: e.setting ?? null, dimension: e.dimension, prompt: e.prompt, reference_answer: e.reference_answer, difficulty: e.difficulty,
    ...answerColumns(e, exerciseSlug(l.slug, e)),
  })));
  await upsert("exercises", exRows.toSorted((a, b) => Number(b.kind === "end_check") - Number(a.kind === "end_check")), "slug");
  await dropOldIdeas();
  upserted.exercises = exRows.length;

  const setStatus = async (slugs: string[], status: "published" | "draft") => {
    const changed: { id: string; slug: string }[] = [];
    for (const b of batches(slugs, NAMES_PER_REQUEST)) changed.push(...ok(await learn.from("lessons").update({ status }).in("slug", b).neq("status", status).select("id, slug"), `set lessons to ${status}`)!);
    return changed;
  };
  for (const b of batches(p.toRetire, NAMES_PER_REQUEST)) ok(await learn.from("exercises").update({ kind: RETIRED_KIND }).in("slug", b), "retire exercises");
  await setStatus(tree.lessons.map((l) => l.slug), "published");
  const hidden = await setStatus(p.toDraft, "draft");
  const { used } = await readUse(learn, hidden.map((l) => l.id));
  const answered = hidden.filter((l) => used.has(l.id)).map((l) => l.slug);
  if (answered.length) {
    await setStatus(answered, "published");
    throw new Error(`answered_during_publish: a learner answered or finished ${answered.join(", ")} while this ran, so it stays up; everything else was published`);
  }
  return { upserted };
}
