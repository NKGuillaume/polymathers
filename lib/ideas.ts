import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Section } from "@/lib/content/schema";

export type Idea = { id: string; slug: string; name: string; definition: string | null; lesson: { slug: string; title: string; position: number; pathway: string; pathwayTitle: string } | null };
export type Around = { needs: Idea[]; leads: Idea[] };

const TERM = /\]\(concept:([a-z0-9-]+)\)/g;
const MOST = 3;

export const termsIn = (sections: Section[]): string[] => [
  ...new Set(sections.flatMap((s) => [s.markdown, ...Object.values(s.levels ?? {})]).flatMap((text) => [...text.matchAll(TERM)].map((m) => m[1]))),
];

export async function findIdeas(db: SupabaseClient, slugs: string[], ids: string[] = []): Promise<Idea[]> {
  if (!slugs.length && !ids.length) return [];
  const { data, error } = await db
    .schema("learn")
    .from("concepts")
    .select("id, slug, name, definition, lesson_concepts(lessons!inner(slug, title, position, pathways!inner(id, title)))")
    .or([slugs.length && `slug.in.(${slugs.join(",")})`, ids.length && `id.in.(${ids.join(",")})`].filter(Boolean).join(","));
  if (error) throw new Error(`idea lookup failed: ${error.message}`);
  return data.map(({ id, slug, name, definition, lesson_concepts }) => {
    const taught = (lesson_concepts as unknown as { lessons: { slug: string; title: string; position: number; pathways: { id: string; title: string } } }[]).map((r) => r.lessons);
    const first = taught.sort((a, b) => a.position - b.position)[0];
    return { id, slug, name, definition, lesson: first ? { slug: first.slug, title: first.title, position: first.position, pathway: first.pathways.id, pathwayTitle: first.pathways.title } : null };
  });
}

export function around(own: { id: string; needs: string[]; leads: string[] }[], ideas: Idea[], pathway: string): Around {
  const inside = new Set(own.map((c) => c.id));
  const side = (ids: string[], nearest: 1 | -1) => {
    const far = (i: Idea) => (i.lesson?.pathway === pathway ? 0 : 1);
    const sorted = ideas
      .filter((i) => ids.includes(i.id) && !inside.has(i.id) && i.lesson)
      .sort((a, b) => far(a) - far(b) || nearest * (a.lesson!.position - b.lesson!.position) || a.name.localeCompare(b.name));
    const shown = sorted.slice(0, MOST);
    const elsewhere = sorted.find(far);
    return elsewhere && !shown.some(far) ? [...shown.slice(0, MOST - 1), elsewhere] : shown;
  };
  return { needs: side(own.flatMap((c) => c.needs), -1), leads: side(own.flatMap((c) => c.leads), 1) };
}

export const termCards = (ideas: Idea[], here: string) =>
  Object.fromEntries(ideas.map((i) => [i.slug, { name: i.name, definition: i.definition, ...(i.lesson && i.lesson.slug !== here && { href: `/lesson/${i.lesson.slug}`, lesson: i.lesson.title }) }]));
