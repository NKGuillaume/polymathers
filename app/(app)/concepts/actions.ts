"use server";

import { z } from "zod";
import { PASS } from "@/lib/assess/engine";
import { currentUser } from "@/lib/auth/current-user";
import { conceptData } from "@/lib/concepts";
import { pack, type SentGraph } from "@/lib/graph-part";
import { serverClient } from "@/lib/supabase/server";

export type Tally = { name: string; right: number; of: number };
export type History = { abilities: Tally[]; settings: Tally[]; last: string | null };
export type ConceptDetails = { definition: string | null; lessons: { slug: string; title: string; pathway: string }[]; history: History };

const ABILITIES = { recall: "Remember it", apply: "Use it", distinguish: "Tell it apart", transfer: "Use it somewhere new", connect: "Connect it" };
const SETTINGS = { design: "Designing", review: "Reviewing work", incident: "Handling an incident" };

export async function wholeGraph(): Promise<SentGraph | null> {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return null;
  return pack((await conceptData(supabase)).graph, true);
}

export async function conceptDetails(id: string): Promise<ConceptDetails | null> {
  const concept = z.uuid().safeParse(id);
  if (!concept.success) return null;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return null;
  const learn = supabase.schema("learn");
  const [about, taught, answers] = await Promise.all([
    learn.from("concepts").select("definition").eq("id", concept.data).maybeSingle(),
    learn.from("lesson_concepts").select("lessons!inner(slug, title, position, pathways!inner(slug))").eq("concept_id", concept.data).eq("lessons.status", "published")
      .overrideTypes<{ lessons: { slug: string; title: string; position: number; pathways: { slug: string } } }[], { merge: false }>(),
    learn.from("attempts")
      .select("score, helped, created_at, exercises!inner(concept_id, kind, stage, setting)")
      .eq("user_id", user.id).eq("status", "graded").eq("exercises.kind", "end_check").eq("exercises.concept_id", concept.data).or("round.is.null,round.eq.1")
      .order("created_at", { ascending: false }).limit(200)
      .overrideTypes<{ score: number; helped: boolean; created_at: string; exercises: { stage: string | null; setting: string | null } }[], { merge: false }>(),
  ]);
  if (about.error || taught.error || answers.error || !about.data) return null;
  const { data } = answers;
  const lessons = taught.data.map((row) => row.lessons).toSorted((a, b) => a.position - b.position || (a.slug < b.slug ? -1 : 1));
  const count = (names: Record<string, string>, of: (e: { stage: string | null; setting: string | null }) => string | null) =>
    Object.entries(names).flatMap(([key, name]) => {
      const own = data.filter((a) => of(a.exercises) === key);
      return own.length ? [{ name, right: own.filter((a) => Number(a.score) >= PASS && !a.helped).length, of: own.length }] : [];
    });
  const history = { abilities: count(ABILITIES, (e) => e.stage ?? "apply"), settings: count(SETTINGS, (e) => e.setting), last: data[0]?.created_at ?? null };
  return { definition: about.data.definition, lessons: lessons.map(({ slug, title, pathways }) => ({ slug, title, pathway: pathways.slug })), history };
}
