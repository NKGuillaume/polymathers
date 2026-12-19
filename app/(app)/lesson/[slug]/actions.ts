"use server";

import { visibleLesson } from "@/lib/lesson";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

/** Moves the session user's section_reached forward to `key` (never back) on a lesson they can see. */
export async function markSection(lessonSlug: string, key: string): Promise<void> {
  if (typeof lessonSlug !== "string" || typeof key !== "string" || lessonSlug.length > 200 || key.length > 200) throw new Error("markSection: bad input");
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("markSection: signed out");
  const learn = supabase.schema("learn");
  const { data: profile, error: perr } = await learn.from("profiles").select("user_id").eq("user_id", user.id).maybeSingle();
  if (perr) throw new Error(`markSection: profile lookup failed: ${perr.message}`);
  if (!profile) throw new Error("markSection: no profile");

  const found = await visibleLesson(supabase, user.id, lessonSlug);
  if (!found) throw new Error("markSection: lesson not found");
  const keys = found.lesson.sections.map((s) => s.key);
  const idx = keys.indexOf(key);
  if (idx < 0) throw new Error("markSection: section not in lesson");

  // clients have no write privilege on learn
  const progress = adminClient().schema("learn").from("lesson_progress");
  const ids = { user_id: user.id, lesson_id: found.lesson.id };
  // insert-if-absent or compare-and-set: a write that loses a race re-reads, so the key only ever moves forward
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data: row, error: rerr } = await learn.from("lesson_progress").select("section_reached").match(ids).maybeSingle();
    if (rerr) throw new Error(`markSection: progress lookup failed: ${rerr.message}`);
    if (!row) {
      const { data, error } = await progress
        .upsert({ ...ids, section_reached: key }, { onConflict: "user_id,lesson_id", ignoreDuplicates: true })
        .select("user_id");
      if (error) throw new Error(`markSection: ${error.message}`);
      if (data.length) return;
      continue;
    }
    const old: string | null = row.section_reached;
    if (old !== null && keys.indexOf(old) >= idx) return; // a stale key (index -1) moves forward
    const update = progress.update({ section_reached: key }).match(ids);
    const { data, error } = await (old === null ? update.is("section_reached", null) : update.eq("section_reached", old)).select("user_id");
    if (error) throw new Error(`markSection: ${error.message}`);
    if (data.length) return;
  }
}
