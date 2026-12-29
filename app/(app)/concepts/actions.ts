"use server";

import { z } from "zod";
import { PASS } from "@/lib/assess/engine";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";

export type Tally = { name: string; right: number; of: number };
export type History = { abilities: Tally[]; settings: Tally[]; last: string | null };

const ABILITIES = { recall: "Remember it", apply: "Use it", distinguish: "Tell it apart", transfer: "Use it somewhere new", connect: "Connect it" };
const SETTINGS = { design: "Designing", review: "Reviewing work", incident: "Handling an incident" };

export async function conceptHistory(id: string): Promise<History | null> {
  const concept = z.uuid().safeParse(id);
  if (!concept.success) return null;
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return null;
  const { data, error } = await supabase.schema("learn").from("attempts")
    .select("score, helped, created_at, exercises!inner(concept_id, kind, stage, setting)")
    .eq("user_id", user.id).eq("status", "graded").eq("exercises.kind", "end_check").eq("exercises.concept_id", concept.data)
    .order("created_at", { ascending: false }).limit(200)
    .overrideTypes<{ score: number; helped: boolean; created_at: string; exercises: { stage: string | null; setting: string | null } }[], { merge: false }>();
  if (error) return null;
  const count = (names: Record<string, string>, of: (e: { stage: string | null; setting: string | null }) => string | null) =>
    Object.entries(names).flatMap(([key, name]) => {
      const own = data.filter((a) => of(a.exercises) === key);
      return own.length ? [{ name, right: own.filter((a) => Number(a.score) >= PASS && !a.helped).length, of: own.length }] : [];
    });
  return { abilities: count(ABILITIES, (e) => e.stage ?? "apply"), settings: count(SETTINGS, (e) => e.setting), last: data[0]?.created_at ?? null };
}
