import type { Point } from "@/lib/plane";
import type { Plane } from "./plane";
import { closestRightOrder, plainCode, repliesTo, TYPED, type Reply, type Rule, type Token } from "./task";

export const NOTHING_WRONG = 0;
const ROUNDING = 1e-9;

export type PartData =
  | { kind: "choice"; ask: string; take: number; bank: Token[] }
  | { kind: "line"; ask: string; isLog?: boolean }
  | { kind: "fix"; ask: string; text: string; bank: Token[] }
  | { kind: "number"; ask: string }
  | { kind: "place"; ask: string; start: Point; t: string }
  | { kind: "order"; ask: string; isLoose?: true; use?: number; bank: Token[] };
export type SteppedData = { plane?: Plane; code?: string[]; confidence: boolean; solved: string[]; parts: PartData[] };
export type PartKey = { right: string; reply: string; notes?: Record<string, string>; miss?: string; accept?: string[]; value?: number; tolerance?: number; replies?: Reply[]; before?: Rule[] };

export const encodePoint = (point: Point) => point.join(",");
const SEPARATOR = ",";
export const encodeKeys = (keys: string[]) => keys.toSorted().join(SEPARATOR);

export type PartCheck = { isRight: boolean; note: string; isUnknown?: true };

const readOrder = (answer: string): string[] | null => {
  try {
    const keys: unknown = JSON.parse(answer);
    return Array.isArray(keys) && keys.every((key) => typeof key === "string") ? keys : null;
  } catch {
    return null;
  }
};

export function rightPartFor(key: PartKey, answer: string): string {
  if (!key.before) return key.right;
  const solution = JSON.parse(key.right) as string[];
  const given = readOrder(answer);
  return given?.length === solution.length ? JSON.stringify(closestRightOrder(given, solution, key.before)) : key.right;
}

export function checkPart(key: PartKey, answer: string, parseNumber: (raw: string) => number | null): PartCheck {
  const noteFor = (said: string) => (key.notes && Object.hasOwn(key.notes, said) ? key.notes[said] : (key.miss ?? ""));
  if (key.accept && answer.startsWith(TYPED)) {
    const line = plainCode(answer.slice(TYPED.length));
    if (key.accept.includes(line)) return { isRight: true, note: "" };
    const note = noteFor(TYPED + line);
    return note ? { isRight: false, note } : { isRight: false, note: "", isUnknown: true };
  }
  if (key.value !== undefined) {
    const number = parseNumber(answer);
    const isRight = number !== null && Math.abs(number - key.value) <= (key.tolerance ?? 0) + ROUNDING;
    return { isRight, note: isRight || number === null ? "" : noteFor(String(number)) };
  }
  if (answer === rightPartFor(key, answer)) return { isRight: true, note: "" };
  if (key.replies) return { isRight: false, note: repliesTo("order", readOrder(answer) ?? [], JSON.parse(key.right) as string[], key.replies).join(" ") };
  const notes = [...new Set(answer.split(SEPARATOR).map(noteFor).filter(Boolean))];
  return { isRight: false, note: noteFor(answer) || notes.join(" ") };
}

export function readParts(answer: string, count: number): string[] | null {
  try {
    const parts: unknown = JSON.parse(answer);
    return Array.isArray(parts) && parts.length === count && parts.every((part) => typeof part === "string") ? parts : null;
  } catch {
    return null;
  }
}

const BEST_PARTIAL_SCORE = 0.6;
export function scoreParts(answer: string, keys: PartKey[], parseNumber: (raw: string) => number | null): number {
  const given = readParts(answer, keys.length);
  if (!given) return 0;
  const share = keys.filter((key, i) => checkPart(key, given[i], parseNumber).isRight).length / keys.length;
  return share === 1 ? 1 : Math.min(share, BEST_PARTIAL_SCORE);
}
