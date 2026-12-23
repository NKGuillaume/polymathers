import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { ConceptRow } from "@/components/assess/screens";
import type { Section } from "@/lib/content/schema";
import type { Assessment } from "./session";

/** The concepts a finished session covered, gaps first, each linked to the lesson section that teaches it. */
export async function resultRows(db: SupabaseClient, a: Assessment): Promise<ConceptRow[]> {
  const status = a.outcome?.concepts ?? {};
  const ids = Object.keys(status);
  if (!ids.length) return [];
  const learn = db.schema("learn");
  const [concepts, lessons] = await Promise.all([
    learn.from("concepts").select("id, slug, name, definition").in("id", ids),
    learn.from("lesson_concepts").select("concept_id, lessons!inner(slug, position, sections)").in("concept_id", ids),
  ]);
  if (concepts.error || lessons.error) throw new Error(`result lookup failed: ${(concepts.error ?? lessons.error)!.message}`);
  const taught = lessons.data.map((r) => ({ concept: r.concept_id as string, ...(r.lessons as unknown as { slug: string; position: number; sections: Section[] }) }));
  const rank = { gap: 0, unknown: 1, secure: 2 };
  return concepts.data
    .map((c) => {
      // the lesson that introduces it is the first one that lists it
      const l = taught.filter((t) => t.concept === c.id).sort((x, y) => x.position - y.position)[0];
      const section = l?.sections?.find((s) => s.concept === c.slug);
      return { id: c.id, name: c.name, definition: c.definition, status: status[c.id], href: l ? `/lesson/${l.slug}/read${section && !section.short ? `#s-${section.key}` : ""}` : null };
    })
    .sort((x, y) => rank[x.status] - rank[y.status] || x.name.localeCompare(y.name));
}
