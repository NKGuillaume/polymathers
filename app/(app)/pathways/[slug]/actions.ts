"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

/** Enrols the session user (never a client-supplied id) in a pathway they can see that has published lessons. */
export async function enroll(pathwaySlug: string): Promise<void> {
  if (typeof pathwaySlug !== "string" || pathwaySlug.length > 200) throw new Error("enroll: bad pathway slug");
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  // only invited users have a profile row
  const { data: profile, error: perr } = await learn.from("profiles").select("user_id").eq("user_id", user.id).maybeSingle();
  if (perr) throw new Error(`enroll: profile lookup failed: ${perr.message}`);
  if (!profile) throw new Error("enroll: no profile");

  // RLS already limits pathways to curated or own; the filter says so here too
  const { data: pathway, error: werr } = await learn
    .from("pathways")
    .select("id")
    .eq("slug", pathwaySlug)
    .or(`owner_id.is.null,owner_id.eq.${user.id}`)
    .maybeSingle();
  if (werr) throw new Error(`enroll: pathway lookup failed: ${werr.message}`);
  if (!pathway) throw new Error("enroll: pathway not found");
  const { count, error: lerr } = await learn
    .from("lessons")
    .select("id", { count: "exact", head: true })
    .eq("pathway_id", pathway.id)
    .eq("status", "published");
  if (lerr) throw new Error(`enroll: lesson lookup failed: ${lerr.message}`);
  if (!count) throw new Error("enroll: pathway has no published lessons");

  // clients have no write privilege on learn; ignoreDuplicates keeps the first started_at
  const { error } = await adminClient()
    .schema("learn")
    .from("enrollments")
    .upsert({ user_id: user.id, pathway_id: pathway.id }, { onConflict: "user_id,pathway_id", ignoreDuplicates: true });
  if (error) throw new Error(`enroll: ${error.message}`);
  revalidatePath(`/pathways/${pathwaySlug}`);
}
