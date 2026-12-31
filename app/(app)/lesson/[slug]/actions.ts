"use server";

import { currentUser } from "@/lib/auth/current-user";
import { readPlace, type LastPlace } from "@/lib/last-place";
import { visibleLesson } from "@/lib/lesson";
import { ALL_PAGES_SEEN, ideaOfPage } from "@/lib/lesson-page";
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

export async function markSection(lessonSlug: string, key: string, sent?: LastPlace): Promise<SaveResult> {
  if (typeof lessonSlug !== "string" || typeof key !== "string" || lessonSlug.length > 200 || key.length > 200) throw new Error("markSection: bad input");
  const place = readPlace(sent);
  if (sent !== undefined && !place) throw new Error("markSection: bad place");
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
  if (place && place.page !== ALL_PAGES_SEEN && !keys.includes(ideaOfPage(place.page))) throw new Error("markSection: page not in lesson");
  const concepts = found.lesson.sections.map((s) => s.concept);
  if (place && !Object.keys(place.levels).every((concept) => concepts.includes(concept))) throw new Error("markSection: level of an idea not in lesson");

  const progress = adminClient().schema("learn").from("lesson_progress");
  const ids = { user_id: user.id, lesson_id: found.lesson.id };
  const lastPlace = place ? { last_place: place } : {};
  for (let attempt = 0; attempt < 3; attempt++) {
    const { data: row, error: rerr } = await learn.from("lesson_progress").select("section_reached").match(ids).maybeSingle();
    if (rerr) throw new Error(`markSection: progress lookup failed: ${rerr.message}`);
    if (!row) {
      const { data, error } = await progress
        .upsert({ ...ids, section_reached: key, ...lastPlace, opened_at: new Date().toISOString() }, { onConflict: "user_id,lesson_id", ignoreDuplicates: true })
        .select("user_id");
      if (error) throw new Error(`markSection: ${error.message}`);
      if (data.length) return "saved";
      continue;
    }
    const old: string | null = row.section_reached;
    const furthest = furthestSection(keys, key, old);
    if (furthest === old && !place) return "saved";
    const update = progress.update({ section_reached: furthest, ...lastPlace, opened_at: new Date().toISOString() }).match(ids);
    const { data, error } = await (old === null ? update.is("section_reached", null) : update.eq("section_reached", old)).select("user_id");
    if (error) throw new Error(`markSection: ${error.message}`);
    if (data.length) return "saved";
  }
  throw new Error("markSection: progress kept changing");
}
