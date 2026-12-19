import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Section } from "@/lib/content/schema";

export type VisibleLesson = {
  lesson: { id: string; slug: string; title: string; position: number; objectives: string[] | null; sections: Section[] };
  pathway: { id: string; slug: string; title: string; source_id: string | null; subject_id: string };
};

/**
 * A published lesson whose pathway the user may see (curated, or their own), or null.
 * The lessons RLS policy lets any signed-in user read every published lesson, so this check is the gate.
 */
export async function visibleLesson(supabase: SupabaseClient, userId: string, slug: string): Promise<VisibleLesson | null> {
  const learn = supabase.schema("learn");
  const { data: lesson, error } = await learn
    .from("lessons")
    .select("id, slug, title, position, objectives, sections, pathway_id")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error(`lesson lookup failed: ${error.message}`);
  if (!lesson) return null;
  const { data: pathway, error: perr } = await learn
    .from("pathways")
    .select("id, slug, title, source_id, subject_id")
    .eq("id", lesson.pathway_id)
    .or(`owner_id.is.null,owner_id.eq.${userId}`)
    .maybeSingle();
  if (perr) throw new Error(`pathway lookup failed: ${perr.message}`);
  if (!pathway) return null;
  const { id, title, position, objectives, sections } = lesson;
  return { lesson: { id, slug: lesson.slug, title, position, objectives, sections: (sections ?? []) as Section[] }, pathway };
}
