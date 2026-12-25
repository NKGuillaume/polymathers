import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Section } from "@/lib/content/schema";

export type VisibleLesson = {
  lesson: { id: string; slug: string; title: string; position: number; objectives: string[] | null; sections: Section[] };
  pathway: { id: string; slug: string; title: string; source_id: string | null; subject_id: string };
};

export async function visibleLesson(supabase: SupabaseClient, userId: string, slug: string): Promise<VisibleLesson | null> {
  const { data, error } = await supabase
    .schema("learn")
    .from("lessons")
    .select("id, slug, title, position, objectives, sections, pathways!inner(id, slug, title, source_id, subject_id)")
    .eq("slug", slug)
    .eq("status", "published")
    .or(`owner_id.is.null,owner_id.eq.${userId}`, { referencedTable: "pathways" })
    .maybeSingle();
  if (error) throw new Error(`lesson lookup failed: ${error.message}`);
  if (!data) return null;
  const { pathways, sections, ...lesson } = data;
  return { lesson: { ...lesson, sections: (sections ?? []) as Section[] }, pathway: pathways as unknown as VisibleLesson["pathway"] };
}
