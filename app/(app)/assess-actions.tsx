"use server";

import { after } from "next/server";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { QuestionView } from "@/components/assess/QuestionForm";
import type { RunnerQuestion } from "@/components/assess/Runner";
import { questionView, runnerQuestion } from "@/components/assess/screens";
import { Prose } from "@/components/lesson/Prose";
import { aiProvider, type GradeView } from "@/lib/ai/provider";
import { checkedRecord, UUID, type AnswerRecord } from "@/lib/assess/answer-record";
import { PASS } from "@/lib/assess/engine";
import { COLS, dueConcepts, start, turn, type Assessment, type Material, type Question } from "@/lib/assess/session";
import { currentUser } from "@/lib/auth/current-user";
import { readParts, type SteppedData } from "@/lib/content/step-parts";
import { taskOfCase } from "@/lib/content/schema";
import { isTask, pairsOf, readAnswer, readTyped, type TaskData } from "@/lib/content/task";
import { gradeByRule, parseNumber, rightAnswerTo, SKIP, typedMiss, type AnswerKey } from "@/lib/assess/rule";
import { isLendable, type Lendable } from "@/lib/assess/spares";
import { canTestOut } from "@/lib/assess/test-out";
import { cleanAnswer, gradeAttempt, type SubmitResult } from "@/lib/grading/submit";
import { visibleLesson } from "@/lib/lesson";
import { drawPractice, MIX, overdue, practiceQuestions, type PracticeQuestion, type Why } from "@/lib/practice";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";
import { openedToday } from "@/lib/weak";

export type Feedback = {
  score: number | null;
  skipped: boolean;
  correct: string | null;
  wrong?: number[];
  note: React.ReactNode;
  explanation: React.ReactNode;
  criteria: GradeView["criteria"];
  last: boolean;
};
export type AnswerResult =
  | { status: "ok"; feedback: Feedback; next?: RunnerQuestion | null }
  | { status: "retry"; wrong: number[]; note: React.ReactNode; bank: boolean }
  | { status: "rejected"; reason: "empty" | "too_long" | "not_a_number" | "signed_out" }
  | { status: "moved" };

const SLUG_MAX_LENGTH = 200;

async function session() {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  return { supabase, user };
}

const grader = (userId: string) => ({ db: adminClient(), ai: aiProvider(), now: () => new Date(), userId });

function gradeWaiting(userId: string) {
  after(async () => {
    try {
      const { data, error } = await adminClient().schema("learn").from("attempts").select("id").eq("user_id", userId).eq("status", "pending").order("created_at").limit(3);
      if (error) throw new Error(`waiting answers lookup failed: ${error.message}`);
      for (const t of data) await gradeAttempt(t.id, grader(userId));
    } catch (e) {
      console.error("gradeWaiting:", e);
    }
  });
}

export async function startRecall(lessonSlug: string): Promise<void> {
  await startCheckpoint(lessonSlug, false);
}

export async function startTestOut(lessonSlug: string): Promise<void> {
  await startCheckpoint(lessonSlug, true);
}

async function startCheckpoint(lessonSlug: string, testOut: boolean): Promise<void> {
  if (typeof lessonSlug !== "string" || lessonSlug.length > SLUG_MAX_LENGTH) throw new Error("startCheckpoint: bad lesson");
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const found = await visibleLesson(supabase, user.id, lessonSlug);
  if (!found) redirect(`/lesson/${encodeURIComponent(lessonSlug)}`);
  const learn = supabase.schema("learn");
  const [{ data: enrolled, error: enrolledError }, { data: rows, error }] = await Promise.all([
    learn.from("enrollments").select("pathway_id").eq("user_id", user.id).eq("pathway_id", found.pathway.id).maybeSingle(),
    learn.from("lesson_concepts").select("concept_id").eq("lesson_id", found.lesson.id),
  ]);
  if (enrolledError) throw new Error(`startCheckpoint: enrolment lookup failed: ${enrolledError.message}`);
  if (!enrolled) redirect(`/pathways/${found.pathway.slug}`);
  if (error || !rows.length) throw new Error(`startCheckpoint: no concepts for ${lessonSlug}: ${error?.message ?? "none"}`);
  if (testOut && !(await canTestOut(supabase, user.id, found.lesson.id))) redirect(`/lesson/${found.lesson.slug}/recall`);
  await start(adminClient(), user.id, found.lesson.id, rows.map((r) => r.concept_id), testOut);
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

async function nextOrClose(userId: string, a: Assessment, material?: Material): Promise<RunnerQuestion | null> {
  const admin = adminClient();
  const t = await turn(admin, userId, a, material);
  if (t.next) return runnerQuestion(a, t);
  const { error } = await admin.schema("learn").rpc("finish_assessment", { p_user: userId, p_assessment: a.id, p_outcome: t.outcome });
  if (error) throw new Error(`finish_assessment failed: ${error.message}`);
  return null;
}

export async function answerQuestion(assessmentId: string, exerciseSlug: string, raw: string, tries = 0, sent?: AnswerRecord): Promise<AnswerResult> {
  if (typeof assessmentId !== "string" || !UUID.test(assessmentId) || typeof exerciseSlug !== "string") return { status: "moved" };
  const supabase = await serverClient();
  const [user, { data: a, error }] = await Promise.all([
    currentUser(supabase),
    supabase.schema("learn").from("assessments")
      .select(`${COLS}, user_id` as const).eq("id", assessmentId).maybeSingle(),
  ]);
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };
  if (error) throw new Error(`answerQuestion: ${error.message}`);
  if (!a || a.user_id !== user.id) return { status: "moved" };
  const { answerId, milliseconds } = checkedRecord(sent);
  const savedEarlier = () => replyAgain(user.id, a as Assessment, exerciseSlug, answerId);
  if (a.finished_at) return savedEarlier();
  const { next: asked, material } = await turn(supabase, user.id, a as Assessment);
  const q = asked?.question;
  if (!q || q.slug !== exerciseSlug) return savedEarlier();
  const bad = unusable(q, answer);
  if (bad) return { status: "rejected", reason: bad };

  const again = a.test_out ? null : await retry(q, answer, tries);
  if (again) return again;

  const admin = adminClient();
  const learn = admin.schema("learn");
  const { data: attemptId, error: serr } = await learn.rpc("save_attempt", { p_user: user.id, p_exercise: q.id, p_answer: answer, p_assessment: a.id, p_answer_id: answerId, p_milliseconds: milliseconds });
  if (serr) {
    if (serr.message === "already_answered" || serr.message === "assessment_closed") return { status: "moved" };
    throw new Error(`answerQuestion: save failed: ${serr.message}`);
  }
  if (tries > 0) {
    const { error: herr } = await learn.from("attempts").update({ helped: true }).eq("id", attemptId);
    if (herr) console.error("answerQuestion: help not noted:", herr.message);
  }
  const graded = await gradeAttempt(attemptId as string, grader(user.id)).catch((e) => {
    console.error("answerQuestion:", e);
    return null;
  });
  const [next, feedback] = await Promise.all([nextOrClose(user.id, a as Assessment, material), feedbackFor(q, answer, graded, false)]);
  return { status: "ok", feedback: { ...feedback, last: !next }, next };
}

async function replyAgain(userId: string, a: Assessment, exerciseSlug: string, answerId: string): Promise<AnswerResult> {
  const { data: saved, error } = await adminClient().schema("learn").from("attempts").select("id, answer, status, exercises!inner(id, format, options)")
    .eq("user_id", userId).eq("assessment_id", a.id).eq("answer_id", answerId).eq("exercises.slug", exerciseSlug).maybeSingle();
  if (error) throw new Error(`replyAgain: ${error.message}`);
  if (!saved) return { status: "moved" };
  const question = saved.exercises as unknown as Asked;
  const stillWithTheAiGrader = saved.status === "pending" && question.format === "text";
  if (stillWithTheAiGrader) return { status: "moved" };
  const graded = await gradeAttempt(saved.id, grader(userId));
  if (graded.status !== "graded") return { status: "moved" };
  const next = a.finished_at ? null : await nextOrClose(userId, a);
  const feedback = await feedbackFor(question, saved.answer, graded, !next);
  return { status: "ok", feedback, next };
}

export async function answerTask(exerciseSlug: string, raw: string, sent?: AnswerRecord): Promise<AnswerResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > SLUG_MAX_LENGTH) return { status: "moved" };
  const { supabase, user } = await session();
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };
  const q = await lessonTask(supabase, user.id, exerciseSlug, (question) => question.kind === "check" || isLendable(question));
  if (!q) return { status: "moved" };
  const bad = unusable(q, answer);
  if (bad) return { status: "rejected", reason: bad };
  const { answerId, milliseconds } = checkedRecord(sent);
  if (q.kind === "end_check") {
    const graded = await gradeUnsaved(q, answer);
    await savePractice(user.id, q.id, graded.score, true, { answerId, milliseconds });
    return { status: "ok", feedback: await feedbackFor(q, answer, { status: "graded", ...graded }, false) };
  }
  const { data: attemptId, error: serr } = await adminClient().schema("learn").rpc("save_attempt", { p_user: user.id, p_exercise: q.id, p_answer: answer, p_answer_id: answerId, p_milliseconds: milliseconds });
  if (serr?.message === "already_answered") return { status: "moved" };
  if (serr) throw new Error(`answerTask: save failed: ${serr.message}`);
  if (taskOfCase(exerciseSlug)) {
    const { error: helpError } = await adminClient().schema("learn").from("attempts").update({ helped: true }).eq("id", attemptId);
    if (helpError) console.error("answerTask: help not noted:", helpError.message);
  }
  const graded = await gradeAttempt(attemptId as string, grader(user.id)).catch((e) => {
    console.error("answerTask:", e);
    return null;
  });
  return { status: "ok", feedback: await feedbackFor(q, answer, graded, false) };
}

async function lessonTask(supabase: SupabaseClient, userId: string, exerciseSlug: string, mayAsk: (question: Lendable) => boolean): Promise<LessonTask | null> {
  const { data: task, error } = await supabase.schema("learn").from("exercises").select("id, kind, stage, format, options, lessons(slug)")
    .eq("slug", exerciseSlug).maybeSingle();
  if (error) throw new Error(`task lookup failed: ${error.message}`);
  const lesson = task?.lessons as unknown as { slug: string } | null;
  return task && lesson && mayAsk(task as Lendable) && (await visibleLesson(supabase, userId, lesson.slug)) ? (task as unknown as LessonTask) : null;
}

export type PracticeBatch = { cards: { question: QuestionView; lesson: { slug: string; title: string }; why: Why }[]; seen: string[] };

const SEEN_MAX = 1000;

export async function morePractice(seen: string[]): Promise<PracticeBatch> {
  if (!Array.isArray(seen) || seen.length > SEEN_MAX || seen.some((s) => typeof s !== "string" || s.length > SLUG_MAX_LENGTH)) throw new Error("morePractice: bad input");
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const draw = await drawPractice(supabase, user.id, seen, MIX.length);
  const seed = crypto.randomUUID();
  return { cards: draw.questions.map((q) => ({ question: questionView(q, seed), lesson: { slug: q.lessons.slug, title: q.lessons.title }, why: q.why })), seen: draw.seen.slice(-SEEN_MAX) };
}

export async function answerPractice(exerciseSlug: string, raw: string, tries = 0, sent?: AnswerRecord): Promise<AnswerResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > SLUG_MAX_LENGTH) return { status: "moved" };
  const { supabase, user } = await session();
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };
  const [q] = await practiceQuestions(supabase, user.id, [exerciseSlug]);
  if (!q) return { status: "moved" };
  const bad = unusable(q, answer);
  if (bad) return { status: "rejected", reason: bad };
  const again = await retry(q, answer, tries);
  if (again) return again;
  const graded = await gradeUnsaved(q, answer);
  try {
    const [late, opened] = await Promise.all([overdue(supabase, user.id), openedToday(supabase, user.id, q.lessons.slug)]);
    const helped = tries > 0 || opened;
    const record = checkedRecord(sent);
    await savePractice(user.id, q.id, graded.score, helped, record);
    const isFirstTry = tries === 0 || graded.score < PASS;
    if (isFirstTry && q.kind === "end_check" && q.concept_id && late.has(q.concept_id)) await countAsReview(user.id, q, answer, helped, record);
  } catch (e) {
    console.error("answerPractice: answer not saved:", e);
  }
  return { status: "ok", feedback: await feedbackFor(q, answer, { status: "graded", ...graded }, false) };
}

export async function answerStretch(exerciseSlug: string, raw: string): Promise<AnswerResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > SLUG_MAX_LENGTH) return { status: "moved" };
  const { supabase, user } = await session();
  if (!user) return { status: "rejected", reason: "signed_out" };
  const answer = cleanAnswer(raw);
  if (typeof answer !== "string") return { status: "rejected", reason: answer.reason };
  const task = await lessonTask(supabase, user.id, exerciseSlug, (question) => question.kind === "check");
  if (!task) return { status: "moved" };
  const problem = unusable(task, answer);
  if (problem) return { status: "rejected", reason: problem };
  return { status: "ok", feedback: await feedbackFor(task, answer, { status: "graded", ...(await gradeUnsaved(task, answer)) }, false) };
}

async function gradeUnsaved(question: Asked, answer: string) {
  const { data: key, error } = await adminClient().schema("learn").from("exercises").select("answer_key").eq("id", question.id).single<{ answer_key: AnswerKey | null }>();
  if (error) throw new Error(`answer key lookup failed: ${error.message}`);
  const graded = gradeByRule(question.format, answer, key.answer_key, "");
  if (!graded) throw new Error(`no answer key for exercise ${question.id}`);
  return graded;
}

async function countAsReview(userId: string, q: PracticeQuestion, answer: string, helped: boolean, { answerId, milliseconds }: AnswerRecord): Promise<void> {
  const learn = adminClient().schema("learn");
  const { data: attemptId, error } = await learn.rpc("save_attempt", { p_user: userId, p_exercise: q.id, p_answer: answer, p_answer_id: answerId, p_milliseconds: milliseconds });
  if (error) throw new Error(`review not saved: ${error.message}`);
  if (helped) {
    const { error: herr } = await learn.from("attempts").update({ helped }).eq("id", attemptId);
    if (herr) console.error("countAsReview: help not noted:", herr.message);
  }
  await gradeAttempt(attemptId as string, grader(userId));
}

async function savePractice(userId: string, exerciseId: string, score: number, helped: boolean, { answerId, milliseconds }: AnswerRecord): Promise<void> {
  const { error } = await adminClient().schema("learn").rpc("save_practice_answer", { p_user: userId, p_exercise: exerciseId, p_score: score, p_helped: helped, p_answer_id: answerId, p_milliseconds: milliseconds });
  if (error) throw new Error(`practice answer not saved: ${error.message}`);
}

type Asked = Pick<Question, "id" | "format" | "options">;
type LessonTask = Asked & Lendable;

async function retry(q: Asked, answer: string, tries: number): Promise<Extract<AnswerResult, { status: "retry" }> | null> {
  if (q.format !== "blanks" || !(q.options as TaskData).typed) return null;
  const { data, error } = await adminClient().schema("learn").from("exercises").select("answer_key").eq("id", q.id).single<{ answer_key: AnswerKey | null }>();
  if (error) throw new Error(`retry: ${error.message}`);
  const miss = typedMiss(answer, data.answer_key, tries);
  return miss && { status: "retry", ...miss, note: miss.note ? <Prose markdown={miss.note} images={false} /> : null };
}

function unusable(q: Asked, answer: string): "not_a_number" | "empty" | null {
  if (answer === SKIP) return null;
  if (q.format === "numeric") return parseNumber(answer) === null ? "not_a_number" : null;
  if (q.format === "choice") return (q.options as { key: string }[] | null)?.some((o) => o.key === answer) ? null : "empty";
  if (q.format === "steps") return readParts(answer, (q.options as unknown as SteppedData).parts.length) ? null : "empty";
  if (!isTask(q.format)) return null;
  const d = q.options as TaskData;
  const length = q.format === "blanks" ? d.text!.split("{{}}").length - 1 : q.format === "fix" ? 2 : q.format === "link" ? pairsOf(d.bank.map((token) => token.key)).length : (d.use ?? d.bank.length);
  return readAnswer(answer, length) ? null : "empty";
}

async function feedbackFor(q: Asked, answer: string, graded: SubmitResult | null, last: boolean): Promise<Feedback> {
  const skipped = answer === SKIP;
  const { data: key, error } = await adminClient().schema("learn").from("exercises").select("answer_key, reference_answer").eq("id", q.id).single<{ answer_key: AnswerKey | null; reference_answer: string }>();
  if (error) throw new Error(`feedback lookup failed: ${error.message}`);
  const done = graded?.status === "graded" ? graded : null;
  const note = done?.grade.misconceptions.join(" ");
  const comment = q.format === "text" && !skipped ? done?.grade.feedback : null;
  const k = key.answer_key;
  const typed = k?.typed && k.solution && readTyped(answer, k.solution, k.typed);
  return {
    score: done?.score ?? null,
    skipped,
    correct: isTask(q.format) ? k && rightAnswerTo(answer, k) : q.format === "choice" ? (k?.correct ?? null) : q.format === "numeric" ? String(k?.value ?? "") : null,
    note: note || comment ? <Prose markdown={[comment, note].filter(Boolean).join("\n\n")} images={false} /> : null,
    ...(typed && { wrong: typed.answer.flatMap((x, i) => (x === k!.solution![i] ? [] : [i])) }),
    explanation: <Prose markdown={key.reference_answer} />,
    criteria: done?.grade.criteria ?? [],
    last,
  };
}

export async function finishSession(assessmentId: string): Promise<void> {
  if (typeof assessmentId !== "string" || !UUID.test(assessmentId)) throw new Error("finishSession: bad id");
  const { supabase, user } = await session();
  if (!user) redirect("/sign-in");
  const { data: a, error } = await supabase.schema("learn").from("assessments").select(`${COLS}, lessons(slug)` as const)
    .eq("id", assessmentId).eq("user_id", user.id).maybeSingle();
  if (error) throw new Error(`finishSession: ${error.message}`);
  if (!a) redirect("/today");
  if (!a.finished_at) await nextOrClose(user.id, a as unknown as Assessment);
  const lesson = a.lessons as unknown as { slug: string } | null;
  redirect(lesson ? `/lesson/${lesson.slug}/recall` : `/review?done=${a.id}`);
}
