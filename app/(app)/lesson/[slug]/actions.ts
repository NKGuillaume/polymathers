"use server";

import { currentUser } from "@/lib/auth/current-user";
import { visibleLesson } from "@/lib/lesson";
import { ALL_PAGES_SEEN, ideaOfPage, PAGE_MAX_LENGTH } from "@/lib/lesson-page";
import { furthestSection } from "@/lib/lesson-progress";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

export async function markOpened(lessonSlug: string): Promise<void> {
  if (typeof lessonSlug !== "string" || lessonSlug.length > 200) throw new Error("markOpened: bad input");
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return;
  const found = await visibleLesson(supabase, user.id, lessonSlug);
  if (!found) return;
  const { error } = await adminClient().schema("learn").from("lesson_progress").update({ opened_at: new Date().toISOString() }).match({ user_id: user.id, lesson_id: found.lesson.id });
  if (error) throw new Error(`markOpened: ${error.message}`);
}

export type SaveResult = "saved" | "signed_out";

export async function markSection(lessonSlug: string, key: string, page?: string): Promise<SaveResult> {
  if (typeof lessonSlug !== "string" || typeof key !== "string" || lessonSlug.length > 200 || key.length > 200) throw new Error("markSection: bad input");
  if (page !== undefined && (typeof page !== "string" || page.length > PAGE_MAX_LENGTH)) throw new Error("markSection: bad page");
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return "signed_out";
  const learn = supabase.schema("learn");
  const { data: profile, error: perr } = await learn.from("profiles").select("user_id").eq("user_id", user.id).maybeSingle();
  if (perr) throw new Error(`markSection: profile lookup failed: ${perr.message}`);
  if (!profile) throw new Error("markSection: no profile");

  const found = await visibleLesson(supabase, user.id, lessonSlug);
  if (!found) throw new Error("markSection: lesson not found");
  const keys = found.lesson.sections.map((s) => s.key);
  if (!keys.includes(key)) throw new Error("markSection: section not in lesson");
  if (page !== undefined && page !== ALL_PAGES_SEEN && !keys.includes(ideaOfPage(page))) throw new Error("markSection: page not in lesson");

  const progress = adminClient().schema("learn").from("lesson_progress");
  const ids = { user_id: user.id, lesson_id: found.lesson.id };
  const openPage = page === undefined ? {} : { last_page: page };
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data: row, error: rerr } = await learn.from("lesson_progress").select("section_reached").match(ids).maybeSingle();
    if (rerr) throw new Error(`markSection: progress lookup failed: ${rerr.message}`);
    if (!row) {
      const { data, error } = await progress
        .upsert({ ...ids, section_reached: key, ...openPage, opened_at: new Date().toISOString() }, { onConflict: "user_id,lesson_id", ignoreDuplicates: true })
        .select("user_id");
      if (error) throw new Error(`markSection: ${error.message}`);
      if (data.length) return "saved";
      continue;
    }
    const old: string | null = row.section_reached;
    const furthest = furthestSection(keys, key, old);
    if (furthest === old && page === undefined) return "saved";
    const update = progress.update({ section_reached: furthest, ...openPage, opened_at: new Date().toISOString() }).match(ids);
    const { data, error } = await (old === null ? update.is("section_reached", null) : update.eq("section_reached", old)).select("user_id");
    if (error) throw new Error(`markSection: ${error.message}`);
    if (data.length) return "saved";
  }
  throw new Error("markSection: progress kept changing");
}
