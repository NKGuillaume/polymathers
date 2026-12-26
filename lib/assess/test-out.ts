import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { TEST_OUT_IDEAS, TEST_OUT_STAGES } from "./engine";

export async function canTestOut(db: SupabaseClient, userId: string, lessonId: string): Promise<boolean> {
  const learn = db.schema("learn");
  const [ideas, questions, finished, sessions] = await Promise.all([
    learn.from("lesson_concepts").select("concept_id").eq("lesson_id", lessonId),
    learn.from("exercises").select("concept_id, stage").eq("lesson_id", lessonId).eq("kind", "end_check").neq("format", "text").in("stage", TEST_OUT_STAGES),
    learn.from("lesson_progress").select("lesson_id").eq("user_id", userId).eq("lesson_id", lessonId).not("completed_at", "is", null),
    learn.from("assessments").select("id").eq("user_id", userId).eq("lesson_id", lessonId).limit(1),
  ]);
  for (const r of [ideas, questions, finished, sessions]) if (r.error) throw new Error(`test-out lookup failed: ${r.error.message}`);
  if (finished.data!.length || sessions.data!.length || !ideas.data!.length || ideas.data!.length > TEST_OUT_IDEAS) return false;
  return ideas.data!.every((idea) => TEST_OUT_STAGES.every((stage) => questions.data!.some((q) => q.concept_id === idea.concept_id && q.stage === stage)));
}
