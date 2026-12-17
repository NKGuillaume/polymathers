import type { SupabaseClient } from "@supabase/supabase-js";
import { aiProvider } from "@/lib/ai/provider";
import { chunkSection } from "./chunk";
import type { ContentTree } from "./load";
import { exerciseSlug } from "./schema";

export type PublishReport = { upserted: Record<string, number>; embeddedChunks: number };
export type PublishPlan = {
  counts: Record<string, number>;
  orphans: string[]; // slugs with learner data that the files no longer contain
  toDraft: string[]; // missing lessons without learner data
  toDelete: string[]; // missing exercises without attempts
};

const EMBED_BATCH = 64;
const BATCH = 500;
type Row = Record<string, unknown>;

const batches = <T>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));
const ok = <T>(r: { data: T; error: { message: string } | null }, what: string): T => {
  if (r.error) throw new Error(`publish: ${what}: ${r.error.message}`);
  return r.data;
};

/** Read-only: what a publish would change, including the orphan check. Used before any write. */
export async function plan(tree: ContentTree, db: SupabaseClient): Promise<PublishPlan> {
  const learn = db.schema("learn");
  const fileLessons = new Set(tree.lessons.map((l) => l.slug));
  const fileExercises = new Set(tree.lessons.flatMap((l) => l.exercises.map((e) => exerciseSlug(l.slug, e.key))));

  // only curated pathways are managed by files
  const pws = ok(await learn.from("pathways").select("id").is("owner_id", null), "read pathways") as Row[];
  const lessons = pws.length
    ? (ok(await learn.from("lessons").select("id, slug, status").in("pathway_id", pws.map((p) => p.id as string)), "read lessons") as { id: string; slug: string; status: string }[])
    : [];
  const exercises = lessons.length
    ? (ok(await learn.from("exercises").select("id, slug, lesson_id").in("lesson_id", lessons.map((l) => l.id)), "read exercises") as { id: string; slug: string; lesson_id: string }[])
    : [];

  const attempted = new Set<string>();
  if (exercises.length)
    for (const b of batches(exercises.map((e) => e.id), BATCH))
      for (const a of ok(await learn.from("attempts").select("exercise_id").in("exercise_id", b), "read attempts") as Row[]) attempted.add(a.exercise_id as string);
  const progressed = new Set<string>();
  if (lessons.length)
    for (const b of batches(lessons.map((l) => l.id), BATCH))
      for (const p of ok(await learn.from("lesson_progress").select("lesson_id").in("lesson_id", b), "read progress") as Row[]) progressed.add(p.lesson_id as string);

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

export async function publish(tree: ContentTree, db: SupabaseClient, opts: { embed: boolean }): Promise<PublishReport> {
  const learn = db.schema("learn");
  // the orphan check runs before any write, so a throw leaves nothing half-done
  const p = await plan(tree, db);
  if (p.orphans.length) throw new Error(`orphan_slug: ${p.orphans.join(", ")} has learner data but is missing from the content files`);

  const upsert = async (table: string, rows: Row[], onConflict: string): Promise<Row[]> => {
    const out: Row[] = [];
    for (const b of batches(rows, BATCH)) out.push(...(ok(await learn.from(table).upsert(b, { onConflict }).select(), `upsert ${table}`) as Row[]));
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
  for (const b of batches(cids, BATCH)) ok(await learn.from("concept_prereqs").delete().in("concept_id", b), "reset prereqs");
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
  for (const b of batches(lids, BATCH)) ok(await learn.from("lesson_concepts").delete().in("lesson_id", b), "reset lesson_concepts");
  await upsert("lesson_concepts", tree.lessons.flatMap((l) => l.concepts.map((c) => ({ lesson_id: lessons.get(l.slug), concept_id: concepts.get(c) }))), "lesson_id,concept_id");

  const exRows = tree.lessons.flatMap((l) => l.exercises.map((e) => ({
    slug: exerciseSlug(l.slug, e.key), lesson_id: lessons.get(l.slug), concept_id: concepts.get(e.concept),
    kind: e.kind, dimension: e.dimension, prompt: e.prompt, rubric: e.rubric, reference_answer: e.reference_answer, difficulty: e.difficulty,
  })));
  await upsert("exercises", exRows, "slug");
  upserted.exercises = exRows.length;

  if (p.toDelete.length) ok(await learn.from("exercises").delete().in("slug", p.toDelete), "delete exercises");
  if (p.toDraft.length) ok(await learn.from("lessons").update({ status: "draft" }).in("slug", p.toDraft), "draft lessons");

  // chunks: one list per (source, locator); ordinal = index within it
  const wanted = new Map<string, Map<string, string[]>>(); // source slug -> locator -> chunks
  const pathwaySource = new Map(tree.pathways.map((w) => [w.slug, w.source]));
  for (const l of tree.lessons)
    for (const s of l.sections) {
      const src = pathwaySource.get(l.pathway)!;
      const byLoc = wanted.get(src) ?? wanted.set(src, new Map()).get(src)!;
      byLoc.set(s.locator, [...(byLoc.get(s.locator) ?? []), ...chunkSection(s.markdown)]);
    }

  let embeddedChunks = 0;
  let chunkTotal = 0;
  for (const [srcSlug, byLoc] of wanted) {
    const sourceId = sources.get(srcSlug)!;
    const aiAllowed = tree.sources.find((s) => s.slug === srcSlug)!.ai_allowed;
    const existing = ok(await learn.from("source_chunks").select("id, locator, ordinal, text").eq("source_id", sourceId), "read chunks") as
      { id: string; locator: string; ordinal: number; text: string }[];
    const noEmbedding = new Set((ok(await learn.from("source_chunks").select("id").eq("source_id", sourceId).is("embedding", null), "read chunks") as Row[]).map((r) => r.id as string));
    const key = (loc: string, ord: number) => `${loc}\u0000${ord}`;
    const have = new Map(existing.map((c) => [key(c.locator, c.ordinal), c]));

    const keep = new Set<string>();
    const todo: { locator: string; ordinal: number; text: string }[] = [];
    for (const [locator, chunks] of byLoc)
      chunks.forEach((text, ordinal) => {
        keep.add(key(locator, ordinal));
        const old = have.get(key(locator, ordinal));
        chunkTotal++;
        // ai_allowed:false chunks must never hold an embedding, so they are always rewritten
        if (old && old.text === text && (aiAllowed ? !noEmbedding.has(old.id) || !opts.embed : noEmbedding.has(old.id))) return;
        todo.push({ locator, ordinal, text });
      });

    const stale = existing.filter((c) => !keep.has(key(c.locator, c.ordinal))).map((c) => c.id);
    for (const b of batches(stale, BATCH)) ok(await learn.from("source_chunks").delete().in("id", b), "delete stale chunks");

    for (const b of batches(todo, EMBED_BATCH)) {
      const vectors = aiAllowed && opts.embed ? await aiProvider().embed(b.map((c) => c.text)) : null;
      if (vectors) embeddedChunks += b.length;
      ok(await learn.from("source_chunks").upsert(
        b.map((c, i) => ({ source_id: sourceId, ...c, embedding: vectors ? JSON.stringify(vectors[i]) : null })),
        { onConflict: "source_id,locator,ordinal" },
      ), "upsert chunks");
    }
  }
  upserted.source_chunks = chunkTotal;
  return { upserted, embeddedChunks };
}
