import { isCore } from "@/lib/daily-route";
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { prereqMap } from "@/lib/assess/session";
import { allRows } from "@/lib/supabase/all";

export type TaughtIdea = { concept: string; lesson: string; pathway: { slug: string; title: string; subject: string } };
export type Suggestion = { slug: string; title: string; ideasBuiltOn: number };

export function suggestNext(finished: string, taught: TaughtIdea[], prereqs: Record<string, string[]>, completedLessons: Set<string>): Suggestion | null {
  const learned = new Set(taught.filter((idea) => idea.pathway.slug === finished).map((idea) => idea.concept));
  const subject = taught.find((idea) => idea.pathway.slug === finished)?.pathway.subject;
  const byPathway = Map.groupBy(taught, (idea) => idea.pathway.slug);
  const candidates = [...byPathway.values()]
    .filter((ideas) => ideas[0].pathway.slug !== finished && ideas.some((idea) => !completedLessons.has(idea.lesson)))
    .map((ideas) => {
      const own = new Set(ideas.map((idea) => idea.concept));
      const needed = new Set(ideas.flatMap((idea) => prereqs[idea.concept] ?? []).filter((concept) => learned.has(concept) && !own.has(concept)));
      return { ...ideas[0].pathway, ideasBuiltOn: needed.size };
    })
    .filter((candidate) => candidate.ideasBuiltOn > 0 || candidate.subject === subject)
    .sort((a, b) => b.ideasBuiltOn - a.ideasBuiltOn || a.title.localeCompare(b.title));
  if (!candidates.length) return null;
  const { slug, title, ideasBuiltOn } = candidates[0];
  return { slug, title, ideasBuiltOn };
}

type TaughtRow = { concept_id: string; lesson_id: string; lessons: { slug: string; pathways: { slug: string; title: string; subjects: { slug: string } } } };

export async function nextPathway(db: SupabaseClient, userId: string, finished: string): Promise<Suggestion | null> {
  const learn = db.schema("learn");
  const [rows, prereqs, progress] = await Promise.all([
    allRows<TaughtRow>("taught idea lookup", (from, to) =>
      learn.from("lesson_concepts").select("concept_id, lesson_id, lessons!inner(slug, pathways!inner(slug, title, subjects!inner(slug)))").eq("lessons.status", "published").is("lessons.pathways.owner_id", null)
        .order("lesson_id").order("concept_id").range(from, to).overrideTypes<TaughtRow[], { merge: false }>()),
    prereqMap(db),
    allRows<{ lesson_id: string }>("progress lookup", (from, to) =>
      learn.from("lesson_progress").select("lesson_id").eq("user_id", userId).not("completed_at", "is", null).order("lesson_id").range(from, to)),
  ]);
  const taught = rows.filter(row => isCore(row.lessons)).map(({ concept_id, lesson_id, lessons: { pathways } }) => ({ concept: concept_id, lesson: lesson_id, pathway: { slug: pathways.slug, title: pathways.title, subject: pathways.subjects.slug } }));
  return suggestNext(finished, taught, prereqs, new Set(progress.map((row) => row.lesson_id)));
}
