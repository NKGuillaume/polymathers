"use server";

import { aiProvider } from "@/lib/ai/provider";
import { cleanAnswer, gradeAttempt, type Rejected, type SubmitResult } from "@/lib/grading/submit";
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

export type { SubmitResult };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// save_attempt's raised errors, as clean results; anything else is "Not sent" on the client
const SAVE_ERRORS: Record<string, Rejected> = { answer_too_long: "too_long", not_enrolled: "not_enrolled", exercise_not_found: "not_found" };

async function sessionUser() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

async function grade(attemptId: string, userId: string): Promise<SubmitResult> {
  try {
    return await gradeAttempt(attemptId, { db: adminClient(), ai: aiProvider(), now: () => new Date(), userId });
  } catch (e) {
    console.error("grade:", e);
    return { status: "pending", reason: "error", attemptId }; // the attempt is saved; Retry grades it later
  }
}

/** Saves the session user's answer to an exercise in a lesson they can see, then grades it (or leaves it pending). */
export async function submitAnswer(exerciseSlug: string, answer: string): Promise<SubmitResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > 200) return { status: "rejected", reason: "not_found" };
  const clean = cleanAnswer(answer);
  if (typeof clean !== "string") return { status: "rejected", reason: clean.reason };
  const { supabase, user } = await sessionUser();
  if (!user) return { status: "rejected", reason: "signed_out" };

  const { data: ex, error } = await supabase.schema("learn").from("exercises").select("id, lessons(slug)").eq("slug", exerciseSlug).maybeSingle();
  if (error) throw new Error(`submitAnswer: exercise lookup failed: ${error.message}`);
  const lesson = ex?.lessons as unknown as { slug: string } | null;
  if (!ex || !lesson || !(await visibleLesson(supabase, user.id, lesson.slug))) return { status: "rejected", reason: "not_found" };

  const { data: attemptId, error: serr } = await adminClient()
    .schema("learn")
    .rpc("save_attempt", { p_user: user.id, p_exercise: ex.id, p_answer: clean });
  if (serr) {
    const reason = SAVE_ERRORS[serr.message];
    if (reason) return { status: "rejected", reason };
    throw new Error(`submitAnswer: save failed: ${serr.message}`);
  }
  return grade(attemptId as string, user.id);
}

/** Grades the session user's pending attempt again (the Retry on "Saved · grading delayed"). */
export async function gradePending(attemptId: string): Promise<SubmitResult> {
  if (typeof attemptId !== "string" || !UUID.test(attemptId)) return { status: "rejected", reason: "not_found" };
  const { user } = await sessionUser();
  if (!user) return { status: "rejected", reason: "signed_out" };
  return grade(attemptId, user.id); // gradeAttempt checks ownership and visibility
}
