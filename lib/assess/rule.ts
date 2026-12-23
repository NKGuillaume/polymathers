import type { GradeView } from "@/lib/ai/provider";
import { isTask, scoreTask, type Solution } from "@/lib/content/task";

export const SKIP = "I don't know yet"; // saved as the answer when the learner asks to be shown

export type AnswerKey = { correct?: string; notes?: Record<string, string>; value?: number; tolerance?: number; solution?: Solution };

/** A typed number: -3.5, 1/2, 1,200 or .25, with an optional unicode minus. Null when it isn't one. */
export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/[\u2212\u2013]/g, "-").replace(/\s*\/\s*/, "/").replace(/^\+/, "");
  const plain = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s) ? s.replace(/,/g, "") : s;
  const m = /^(-?(?:\d+\.?\d*|\.\d+))(?:\/(-?(?:\d+\.?\d*|\.\d+)))?$/.exec(plain);
  if (!m) return null;
  const n = Number(m[1]) / (m[2] === undefined ? 1 : Number(m[2]));
  return Number.isFinite(n) ? n : null;
}

/** Grades without AI, or null when the question needs the rubric. */
export function gradeByRule(format: string, answer: string, key: AnswerKey | null, explanation: string): { score: number; grade: GradeView } | null {
  const result = (right: boolean, note = "", score = right ? 1 : 0) => ({
    score,
    grade: { criteria: [], strengths: [], misconceptions: !right && note ? [note] : [], feedback: explanation },
  });
  if (answer === SKIP) return result(false);
  if (format === "choice" && key?.correct) return result(answer === key.correct, key.notes?.[answer]);
  if (isTask(format) && key?.solution) {
    const score = scoreTask(answer, key.solution);
    return result(score === 1, "", score);
  }
  if (format === "numeric" && key?.value !== undefined) {
    const n = parseNumber(answer);
    // the epsilon keeps 0.1 + 0.2 style noise from failing an exact answer
    return result(n !== null && Math.abs(n - key.value) <= (key.tolerance ?? 0) + 1e-9);
  }
  return null;
}
