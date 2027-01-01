"use server";

import { Inline } from "@/components/lesson/Prose";
import { UUID } from "@/lib/assess/answer-record";
import { parseNumber, SKIP, type AnswerKey } from "@/lib/assess/rule";
import { currentUser } from "@/lib/auth/current-user";
import { checkPart, rightPartFor } from "@/lib/content/step-parts";
import { TYPED } from "@/lib/content/task";
import { visibleLesson } from "@/lib/lesson";
import { adminClient } from "@/lib/supabase/admin";
import { serverClient } from "@/lib/supabase/server";

export type StepResult =
  | { status: "ok"; isRight: boolean; right: string; note: React.ReactNode; reply: React.ReactNode }
  | { status: "unknown" | "not_a_number" | "signed_out" | "moved" };

const SLUG_MAX_LENGTH = 200;
const PART_MAX_LENGTH = 400;
const LOGGED_MAX_LENGTH = 100;
const CONTROL_CHARACTERS = /\p{Cc}/gu;

export async function checkStep(exerciseSlug: string, part: number, answer: string): Promise<StepResult> {
  if (typeof exerciseSlug !== "string" || exerciseSlug.length > SLUG_MAX_LENGTH || !Number.isInteger(part) || typeof answer !== "string" || !answer || answer.length > PART_MAX_LENGTH) return { status: "moved" };
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return { status: "signed_out" };
  const { data: exercise, error } = await adminClient().schema("learn").from("exercises").select("answer_key, lessons!inner(slug)").eq("slug", exerciseSlug).eq("format", "steps").eq("kind", "check").maybeSingle();
  if (error) throw new Error(`checkStep: ${error.message}`);
  const lesson = exercise?.lessons as unknown as { slug: string } | undefined;
  const key = (exercise?.answer_key as AnswerKey | null)?.parts?.[part];
  if (!lesson || !key || !(await visibleLesson(supabase, user.id, lesson.slug))) return { status: "moved" };
  if (key.value !== undefined && answer !== SKIP && parseNumber(answer) === null) return { status: "not_a_number" };
  const check = answer === SKIP ? { isRight: false, note: "" } : checkPart(key, answer, parseNumber);
  if (check.isUnknown) {
    console.info(`typed fix to look at, ${exerciseSlug}, step ${part + 1}: ${answer.slice(TYPED.length, TYPED.length + LOGGED_MAX_LENGTH).replace(CONTROL_CHARACTERS, " ")}`);
    return { status: "unknown" };
  }
  return { status: "ok", isRight: check.isRight, right: rightPartFor(key, answer), note: check.note ? <Inline markdown={check.note} /> : null, reply: <Inline markdown={key.reply} /> };
}

const CONFIDENCE = ["low", "medium", "high"] as const;
export type Confidence = (typeof CONFIDENCE)[number];

export async function noteConfidence(answerId: string, confidence: Confidence): Promise<void> {
  if (typeof answerId !== "string" || !UUID.test(answerId) || !CONFIDENCE.includes(confidence)) throw new Error("noteConfidence: bad input");
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) return;
  const { error } = await adminClient().schema("learn").from("attempts").update({ confidence }).eq("user_id", user.id).eq("answer_id", answerId);
  if (error) throw new Error(`noteConfidence: ${error.message}`);
}
