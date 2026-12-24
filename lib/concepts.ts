import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { prereqMap } from "@/lib/assess/session";
import { buildGraph, type Graph, type GraphInput } from "@/lib/concept-graph";
import { allRows } from "@/lib/supabase/all";

export type PathwayInfo = { slug: string; name: string; subject: string; source: string | null };
export type ConceptInfo = { definition: string | null; lessons: { slug: string; title: string; pathway: string }[] };
export type ConceptData = { graph: Graph; pathways: PathwayInfo[]; info: Record<string, ConceptInfo>; prereqs: Record<string, string[]> };

type ConceptRow = { id: string; slug: string; name: string; definition: string | null; subjects: { slug: string } };
type TaughtRow = { concept_id: string; lessons: { slug: string; title: string; position: number; pathways: { slug: string } } };
type PathwayRow = { slug: string; title: string; subjects: { slug: string; name: string }; sources: { title: string } | null };

let last: { key: string; graph: Graph } | null = null;

function graphOf(input: GraphInput): Graph {
  const key = JSON.stringify(input);
  if (last?.key !== key) last = { key, graph: buildGraph(input) };
  return last.graph;
}

export async function conceptData(db: SupabaseClient): Promise<ConceptData> {
  const learn = db.schema("learn");
  const [concepts, taught, rows, prereqs, related] = await Promise.all([
    allRows<ConceptRow>("concept lookup", (from, to) => learn.from("concepts").select("id, slug, name, definition, subjects!inner(slug)").order("id").range(from, to).overrideTypes<ConceptRow[], { merge: false }>()),
    allRows<TaughtRow>("lesson lookup", (from, to) =>
      learn.from("lesson_concepts").select("concept_id, lessons!inner(slug, title, position, pathways!inner(slug))").eq("lessons.status", "published").order("lesson_id").order("concept_id").range(from, to).overrideTypes<TaughtRow[], { merge: false }>()),
    allRows<PathwayRow>("pathway lookup", (from, to) => learn.from("pathways").select("slug, title, subjects!inner(slug, name), sources(title)").order("slug").range(from, to).overrideTypes<PathwayRow[], { merge: false }>()),
    prereqMap(db),
    allRows<{ concept_id: string; related_id: string }>("related concept lookup", (from, to) => learn.from("concept_links").select("concept_id, related_id").order("concept_id").order("related_id").range(from, to)),
  ]);
  const lessons = Map.groupBy(taught.toSorted((a, b) => a.lessons.position - b.lessons.position || (a.lessons.slug < b.lessons.slug ? -1 : 1)), (t) => t.concept_id);
  const used = new Set(taught.map((t) => t.lessons.pathways.slug));
  const pathways = rows.filter((p) => used.has(p.slug)).map((p) => ({ slug: p.slug, name: p.title, subject: p.subjects.slug, source: p.sources?.title ?? null }));
  const subjects = new Map(rows.map((p) => [p.subjects.slug, p.subjects]));
  const live = concepts.filter((c) => lessons.has(c.id));
  return {
    graph: graphOf({
      subjects: [...subjects.values()].map(({ slug, name }) => ({ slug, name })).toSorted((a, b) => (a.slug < b.slug ? -1 : 1)),
      pathways: pathways.map(({ slug, name, subject }) => ({ slug, name, subject })),
      concepts: live.map((c) => ({ id: c.id, slug: c.slug, name: c.name, subject: c.subjects.slug, pathways: [...new Set(lessons.get(c.id)!.map((t) => t.lessons.pathways.slug))], order: lessons.get(c.id)![0].lessons.position })),
      prereqs,
      related: related.map((r): [string, string] => [r.concept_id, r.related_id]),
    }),
    pathways,
    info: Object.fromEntries(live.map((c) => [c.id, { definition: c.definition, lessons: lessons.get(c.id)!.map((t) => ({ slug: t.lessons.slug, title: t.lessons.title, pathway: t.lessons.pathways.slug })) }])),
    prereqs,
  };
}
