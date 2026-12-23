"use server";

import { after } from "next/server";
import { redirect } from "next/navigation";
import type { QuestionView } from "@/components/assess/QuestionForm";
import { questionView } from "@/components/assess/screens";
import { Prose } from "@/components/lesson/Prose";
import { aiProvider, type GradeView } from "@/lib/ai/provider";
import { PASS } from "@/lib/assess/engine";
import { dueConcepts, start, turn, type Assessment, type Question } from "@/lib/assess/session";
import { isTask, readAnswer, type TaskData } from "@/lib/content/task";
import { gradeByRule, parseNumber, SKIP, type AnswerKey } from "@/lib/assess/rule";
import { cleanAnswer, gradeAttempt, type SubmitResult } from "@/lib/grading/submit";
import { visibleLesson } from "@/lib/lesson";
import { drawPractice, practiceQuestions } from "@/lib/practice";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

export type Feedback = {
  /** null: saved, but the AI grader is unavailable */
  score: number | null;
  skipped: boolean;
  /** choice: the right option's key; numeric: the right number; task: the right answer, as JSON */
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
  const bad = unusable(q, answer);
  if (bad) return { status: "rejected", reason: bad };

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
  return { status: "ok", feedback: await feedbackFor(q, answer, graded, last) };
}

/** An answer to one of the lesson's own tasks, graded on the spot. The lesson itself is finished by its recall. */
export async function answerTask(exerciseSlug: string, raw: string, guess = false): Promise<AnswerResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > 200) return { status: "moved" };
  const { supabase, user } = await session();
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };
  const { data: q, error } = await supabase.schema("learn").from("exercises").select("id, slug, format, options, lessons(slug)")
    .eq("slug", exerciseSlug).eq("kind", "check").maybeSingle();
  if (error) throw new Error(`answerTask: ${error.message}`);
  const lesson = q?.lessons as unknown as { slug: string } | null;
  if (!q || !lesson || !(await visibleLesson(supabase, user.id, lesson.slug))) return { status: "moved" };
  const bad = unusable(q as Asked, answer);
  if (bad) return { status: "rejected", reason: bad };
  if (guess === true) {
    const { data: key, error: kerr } = await adminClient().schema("learn").from("exercises").select("answer_key").eq("id", q.id).single<{ answer_key: AnswerKey | null }>();
    if (kerr) throw new Error(`answerTask: ${kerr.message}`);
    const score = gradeByRule(q.format, answer, key.answer_key, "")?.score ?? 0;
    if (score < PASS) return { status: "ok", feedback: { score, skipped: answer === SKIP, correct: null, note: null, explanation: null, criteria: [], last: false } };
  }
  const { data: attemptId, error: serr } = await adminClient().schema("learn").rpc("save_attempt", { p_user: user.id, p_exercise: q.id, p_answer: answer });
  if (serr) throw new Error(`answerTask: save failed: ${serr.message}`);
  const graded = await gradeAttempt(attemptId as string, grader(user.id)).catch((e) => {
    console.error("answerTask:", e);
    return null; // saved; it counts as not graded yet
  });
  return { status: "ok", feedback: await feedbackFor(q as Asked, answer, graded, false) };
}

export type PracticeBatch = { cards: { question: QuestionView; lesson: { slug: string; title: string } }[]; seen: string[] };

/** The next screens of endless practice. `seen` is what the last call returned; [] starts afresh. */
export async function morePractice(seen: string[]): Promise<PracticeBatch> {
  if (!Array.isArray(seen) || seen.length > 1000 || seen.some((s) => typeof s !== "string" || s.length > 200)) throw new Error("morePractice: bad input");
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const draw = await drawPractice(supabase, user.id, seen, 5);
  const seed = crypto.randomUUID(); // options change places when a question comes round again
  return { cards: draw.questions.map((q) => ({ question: questionView(q, seed), lesson: { slug: q.lessons.slug, title: q.lessons.title } })), seen: draw.seen };
}

/** An answer in endless practice: graded by rule and shown. Nothing is saved, so mastery and reviews stay as they are. */
export async function answerPractice(exerciseSlug: string, raw: string): Promise<AnswerResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > 200) return { status: "moved" };
  const { supabase, user } = await session();
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };
  const [q] = await practiceQuestions(supabase, user.id, [exerciseSlug]);
  if (!q) return { status: "moved" };
  const bad = unusable(q, answer);
  if (bad) return { status: "rejected", reason: bad };
  const { data: key, error } = await adminClient().schema("learn").from("exercises").select("answer_key").eq("id", q.id).single<{ answer_key: AnswerKey | null }>();
  if (error) throw new Error(`answerPractice: ${error.message}`);
  const graded = gradeByRule(q.format, answer, key.answer_key, "");
  if (!graded) throw new Error(`answerPractice: no answer key for ${exerciseSlug}`);
  return { status: "ok", feedback: await feedbackFor(q, answer, { status: "graded", ...graded }, false) };
}

type Asked = Pick<Question, "id" | "format" | "options">;

/** Why this answer can't be graded, or null. */
function unusable(q: Asked, answer: string): "not_a_number" | "empty" | null {
  if (answer === SKIP) return null;
  if (q.format === "numeric") return parseNumber(answer) === null ? "not_a_number" : null;
  if (q.format === "choice") return (q.options as { key: string }[] | null)?.some((o) => o.key === answer) ? null : "empty";
  if (!isTask(q.format)) return null;
  const d = q.options as TaskData;
  const length = q.format === "blanks" ? d.text!.split("{{}}").length - 1 : q.format === "fix" ? 2 : d.bank.length;
  return readAnswer(answer, length) ? null : "empty";
}

/** What the learner sees once an answer is saved. */
async function feedbackFor(q: Asked, answer: string, graded: SubmitResult | null, last: boolean): Promise<Feedback> {
  const skipped = answer === SKIP;
  // the answer is in, so its key can be shown now
  const { data: key } = await adminClient().schema("learn").from("exercises").select("answer_key, reference_answer").eq("id", q.id).single<{ answer_key: AnswerKey | null; reference_answer: string }>();
  const done = graded?.status === "graded" ? graded : null;
  const note = done?.grade.misconceptions.join(" ");
  const comment = q.format === "text" && !skipped ? done?.grade.feedback : null;
  const k = key?.answer_key;
  return {
    score: done?.score ?? null,
    skipped,
    correct: isTask(q.format) ? (k?.solution ? JSON.stringify(k.solution) : null) : q.format === "choice" ? (k?.correct ?? null) : q.format === "numeric" ? String(k?.value ?? "") : null,
    note: note || comment ? <Prose markdown={[comment, note].filter(Boolean).join("\n\n")} images={false} /> : null,
    explanation: key ? <Prose markdown={key.reference_answer} /> : null,
    criteria: done?.grade.criteria ?? [],
    last,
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
