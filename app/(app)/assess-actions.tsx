"use server";

import { after } from "next/server";
import { redirect } from "next/navigation";
import { Prose } from "@/components/lesson/Reading";
import { aiProvider, type GradeView } from "@/lib/ai/provider";
import { dueConcepts, start, turn, type Assessment } from "@/lib/assess/session";
import { parseNumber, SKIP, type AnswerKey } from "@/lib/assess/rule";
import { cleanAnswer, gradeAttempt } from "@/lib/grading/submit";
import { visibleLesson } from "@/lib/lesson";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

export type Feedback = {
  /** null: saved, but the AI grader is unavailable */
  score: number | null;
  skipped: boolean;
  /** choice: the right option's key; numeric: the right number */
  correct: string | null;
  note: React.ReactNode;
  explanation: React.ReactNode;
  criteria: GradeView["criteria"];
  last: boolean;
};
export type AnswerResult =
  | { status: "ok"; feedback: Feedback }
  | { status: "rejected"; reason: "empty" | "too_long" | "not_a_number" | "signed_out" }
  /** answered in another tab, or the session is over: the page shows where things stand */
  | { status: "moved" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function session() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

const grader = (userId: string) => ({ db: adminClient(), ai: aiProvider(), now: () => new Date(), userId });

/** Answers saved while the AI grader was down get graded when the learner next starts a session. */
function gradeWaiting(userId: string) {
  after(async () => {
    try {
      const { data } = await adminClient().schema("learn").from("attempts").select("id").eq("user_id", userId).eq("status", "pending").order("created_at").limit(3);
      for (const t of data ?? []) await gradeAttempt(t.id, grader(userId));
    } catch (e) {
      console.error("gradeWaiting:", e); // they stay pending for next time
    }
  });
}

export async function startRecall(lessonSlug: string): Promise<void> {
  if (typeof lessonSlug !== "string" || lessonSlug.length > 200) throw new Error("startRecall: bad lesson");
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const found = await visibleLesson(supabase, user.id, lessonSlug);
  if (!found) throw new Error("startRecall: lesson not found");
  const learn = supabase.schema("learn");
  const [{ data: enrolled }, { data: rows, error }] = await Promise.all([
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id).eq("pathway_id", found.pathway.id).maybeSingle(),
    learn.from("lesson_concepts").select("concept_id").eq("lesson_id", found.lesson.id),
  ]);
  if (!enrolled) redirect(`/pathways/${found.pathway.slug}`);
  if (error || !rows.length) throw new Error(`startRecall: no concepts for ${lessonSlug}: ${error?.message ?? "none"}`);
  await start(adminClient(), user.id, found.lesson.id, rows.map((r) => r.concept_id));
  gradeWaiting(user.id);
  redirect(`/lesson/${found.lesson.slug}/recall`);
}

export async function startReview(): Promise<void> {
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const { concepts } = await dueConcepts(supabase, user.id);
  if (concepts.length) await start(adminClient(), user.id, null, concepts);
  gradeWaiting(user.id);
  redirect("/review");
}

/** Closes the session's current turn if nothing is left to ask. Returns whether it is over. */
async function closeIfDone(userId: string, a: Assessment): Promise<boolean> {
  const admin = adminClient();
  const t = await turn(admin, userId, a);
  if (t.next) return false;
  const { error } = await admin.schema("learn").rpc("finish_assessment", { p_user: userId, p_assessment: a.id, p_outcome: t.outcome });
  if (error) throw new Error(`finish_assessment failed: ${error.message}`);
  return true;
}

export async function answerQuestion(assessmentId: string, exerciseSlug: string, raw: string): Promise<AnswerResult> {
  if (typeof assessmentId !== "string" || !UUID.test(assessmentId) || typeof exerciseSlug !== "string") return { status: "moved" };
  const { supabase, user } = await session();
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };

  const { data: a, error } = await supabase.schema("learn").from("assessments")
    .select("id, lesson_id, concepts, prior, started_at, finished_at, outcome").eq("id", assessmentId).eq("user_id", user.id).is("finished_at", null).maybeSingle();
  if (error) throw new Error(`answerQuestion: ${error.message}`);
  if (!a) return { status: "moved" };
  // the server decides what is asked: only the current question can be answered
  const q = (await turn(supabase, user.id, a as Assessment)).next?.question;
  if (!q || q.slug !== exerciseSlug) return { status: "moved" };
  const skipped = answer === SKIP;
  if (!skipped && q.format === "numeric" && parseNumber(answer) === null) return { status: "rejected", reason: "not_a_number" };
  if (!skipped && q.format === "choice" && !q.options?.some((o) => o.key === answer)) return { status: "rejected", reason: "empty" };

  const admin = adminClient();
  const learn = admin.schema("learn");
  const { data: attemptId, error: serr } = await learn.rpc("save_attempt", { p_user: user.id, p_exercise: q.id, p_answer: answer, p_assessment: a.id });
  if (serr) {
    if (serr.message === "already_answered" || serr.message === "assessment_closed") return { status: "moved" };
    throw new Error(`answerQuestion: save failed: ${serr.message}`);
  }
  const graded = await gradeAttempt(attemptId as string, grader(user.id)).catch((e) => {
    console.error("answerQuestion:", e);
    return null; // the answer is saved; it counts as not graded yet
  });
  const last = await closeIfDone(user.id, a as Assessment);
  // the answer is in, so its key can be shown now
  const { data: key } = await learn.from("exercises").select("answer_key, reference_answer").eq("id", q.id).single<{ answer_key: AnswerKey | null; reference_answer: string }>();
  const done = graded?.status === "graded" ? graded : null;
  const note = done?.grade.misconceptions.join(" ");
  const comment = q.format === "text" && !skipped ? done?.grade.feedback : null;
  return {
    status: "ok",
    feedback: {
      score: done?.score ?? null,
      skipped,
      correct: q.format === "choice" ? (key?.answer_key?.correct ?? null) : q.format === "numeric" ? String(key?.answer_key?.value ?? "") : null,
      note: note || comment ? <Prose markdown={[comment, note].filter(Boolean).join("\n\n")} images={false} /> : null,
      explanation: key ? <Prose markdown={key.reference_answer} /> : null,
      criteria: done?.grade.criteria ?? [],
      last,
    },
  };
}

/** For a session whose last answer was saved but never closed (the connection dropped in between). */
export async function finishSession(assessmentId: string): Promise<void> {
  if (typeof assessmentId !== "string" || !UUID.test(assessmentId)) throw new Error("finishSession: bad id");
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const { data: a } = await supabase.schema("learn").from("assessments").select("id, lesson_id, concepts, prior, started_at, finished_at, outcome, lessons(slug)")
    .eq("id", assessmentId).eq("user_id", user.id).maybeSingle();
  if (!a) redirect("/today");
  if (!a.finished_at) await closeIfDone(user.id, a as unknown as Assessment);
  const lesson = a.lessons as unknown as { slug: string } | null;
  redirect(lesson ? `/lesson/${lesson.slug}/recall` : `/review?done=${a.id}`);
}
