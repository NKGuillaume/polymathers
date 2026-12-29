"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth/current-user";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

export async function enroll(pathwaySlug: string, lessonSlug: string | null): Promise<void> {
  if (typeof pathwaySlug !== "string" || pathwaySlug.length > 200) throw new Error("enroll: bad pathway slug");
  if (lessonSlug !== null && (typeof lessonSlug !== "string" || lessonSlug.length > 200)) throw new Error("enroll: bad lesson slug");
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const learn = supabase.schema("learn");

  const { data: profile, error: perr } = await learn.from("profiles").select("user_id").eq("user_id", user.id).maybeSingle();
  if (perr) throw new Error(`enroll: profile lookup failed: ${perr.message}`);
  if (!profile) throw new Error("enroll: no profile");

  const { data: pathway, error: werr } = await learn
    .from("pathways")
    .select("id")
    .eq("slug", pathwaySlug)
    .or(`owner_id.is.null,owner_id.eq.${user.id}`)
    .maybeSingle();
  if (werr) throw new Error(`enroll: pathway lookup failed: ${werr.message}`);
  if (!pathway) throw new Error("enroll: pathway not found");
  const published = learn.from("lessons").select("slug").eq("pathway_id", pathway.id).eq("status", "published");
  const { data: first, error: lerr } = await (lessonSlug === null ? published : published.eq("slug", lessonSlug)).order("position").limit(1).maybeSingle();
  if (lerr) throw new Error(`enroll: lesson lookup failed: ${lerr.message}`);
  if (!first) throw new Error("enroll: no such published lesson");

  const { error } = await adminClient()
    .schema("learn")
    .from("enrollments")
    .upsert({ user_id: user.id, pathway_id: pathway.id }, { onConflict: "user_id,pathway_id", ignoreDuplicates: true });
  if (error) throw new Error(`enroll: ${error.message}`);
  revalidatePath(`/pathways/${pathwaySlug}`);
  redirect(`/lesson/${first.slug}`);
}
