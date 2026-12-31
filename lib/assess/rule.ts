import type { GradeView } from "@/lib/ai/provider";
import { scoreParts, type PartKey } from "@/lib/content/step-parts";
import { closestRightOrder, HINTED_SCORE, isTask, readAnswer, readTyped, repliesTo, scoreLinks, scoreTask, smallNumber, type Reply, type Rule, type Solution, type Typed } from "@/lib/content/task";

export const SKIP = "I don't know yet";

export type AnswerKey = { correct?: string; notes?: Record<string, string>; value?: number; tolerance?: number; solution?: Solution; replies?: Reply[]; typed?: Typed; parts?: PartKey[]; before?: Rule[] };

const WITH_BANK = "Right, with the word bank. It will come back, so you can type it yourself.";

export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/[\u2212\u2013]/g, "-").replace(/\s*\/\s*/, "/").replace(/^\+/, "");
  const word = smallNumber(s);
  if (word !== null) return word;
  const plain = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s) ? s.replace(/,/g, "") : s;
  const m = /^(-?(?:\d+\.?\d*|\.\d+))(?:\/(-?(?:\d+\.?\d*|\.\d+)))?$/.exec(plain);
  if (!m) return null;
  const n = Number(m[1]) / (m[2] === undefined ? 1 : Number(m[2]));
  return Number.isFinite(n) ? n : null;
}

export function gradeByRule(format: string, answer: string, key: AnswerKey | null, explanation: string): { score: number; grade: GradeView } | null {
  const result = (right: boolean, note = "", score = right ? 1 : 0) => ({
    score,
    grade: { criteria: [], strengths: [], misconceptions: !right && note ? [note] : [], feedback: explanation },
  });
  if (answer === SKIP) return result(false);
  if (format === "choice" && key?.correct) return result(answer === key.correct, key.notes?.[answer]);
  if (isTask(format) && key?.solution) {
    const { solution, typed, replies = [] } = key;
    const read = typed && readTyped(answer, solution, typed);
    const given = typed ? (read?.answer ?? null) : readAnswer(answer, solution.length);
    const score = !given ? 0 : format === "link" ? scoreLinks(given, solution) : scoreTask(JSON.stringify(given), closestRightOrder(given, solution, key.before));
    if (score === 1) return read?.hinted ? result(false, WITH_BANK, HINTED_SCORE) : result(true);
    const slots = solution.map((_, i) => ({ key: `t${i}` }));
    return result(false, given ? repliesTo(format, given, solution, replies, slots).join("\n\n") : "", score);
  }
  if (format === "steps" && key?.parts) {
    const score = scoreParts(answer, key.parts, parseNumber);
    return result(score === 1, "", score);
  }
  if (format === "numeric" && key?.value !== undefined) {
    const n = parseNumber(answer);
    return result(n !== null && Math.abs(n - key.value) <= (key.tolerance ?? 0) + 1e-9);
  }
  return null;
}

export function rightAnswerTo(answer: string, { solution, before }: AnswerKey): string | null {
  if (!solution) return null;
  const given = before && readAnswer(answer, solution.length);
  return JSON.stringify(given ? closestRightOrder(given, solution, before) : solution);
}

export const FREE_TRIES = 2;

export function typedMiss(answer: string, key: AnswerKey | null, tries: number): { wrong: number[]; note: string; bank: boolean } | null {
  if (!key?.typed || !key.solution || answer === SKIP || !Number.isInteger(tries) || tries < 0 || tries >= FREE_TRIES) return null;
  const { solution, typed, replies = [] } = key;
  const read = readTyped(answer, solution, typed);
  if (!read || read.hinted) return null;
  const wrong = read.answer.flatMap((x, i) => (x === solution[i] ? [] : [i]));
  return wrong.length ? { wrong, note: repliesTo("blanks", read.answer, solution, replies).join("\n\n"), bank: tries + 1 === FREE_TRIES } : null;
}
