import type { Exercise } from "./schema";

export const TASK_FORMATS = ["blanks", "fix", "order", "sort"] as const;
export type TaskFormat = (typeof TASK_FORMATS)[number];
export const isTask = (format: string): format is TaskFormat => (TASK_FORMATS as readonly string[]).includes(format);

export type Token = { key: string; text: string };
/** What the learner may see of a task. `text` holds {{}} at each blank. */
export type TaskData = { code: boolean; text?: string; lines?: string[]; bins?: string[]; bank: Token[] };
/**
 * Every task's answer is one array: blanks, the token in each gap; fix, [line, token]; order, the tokens in order;
 * sort, the group of each token in bank order.
 */
export type Solution = (string | number)[];

export const BLANK = /\{\{(.*?)\}\}/g;
export const blanksIn = (text: string) => [...text.matchAll(BLANK)].map((m) => m[1]);

/** The same shuffle for the same seed, so publishing twice changes nothing. */
function shuffle(xs: string[], seed: string): string[] {
  const rank = (s: string) => {
    let h = 2166136261;
    for (const c of seed + "\u0000" + s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return (h ^ (h >>> 13)) >>> 0;
  };
  return xs.toSorted((a, b) => rank(a) - rank(b));
}

/** Splits an authored task into what is shown and what stays on the server. Keys follow the shuffled order, so they give nothing away. */
export function toTask(e: Extract<Exercise, { format: TaskFormat }>, seed: string): { data: TaskData; solution: Solution } {
  const deal = (texts: string[]) => {
    const bank = shuffle(texts, seed).map((text, i) => ({ key: `t${i}`, text }));
    return { bank, key: (text: string) => bank.find((t) => t.text === text)!.key };
  };
  if (e.format === "blanks") {
    const words = blanksIn(e.text);
    const { bank, key } = deal([...words, ...e.decoys]);
    return { data: { code: e.code, text: e.text.replace(BLANK, "{{}}"), bank }, solution: words.map(key) };
  }
  if (e.format === "fix") {
    const { bank, key } = deal([e.fix, ...e.decoys]);
    return { data: { code: e.code, lines: e.lines, bank }, solution: [e.wrong, key(e.fix)] };
  }
  if (e.format === "order") {
    let texts = shuffle(e.items, seed);
    if (texts.every((t, i) => t === e.items[i])) texts = [...texts.slice(1), texts[0]];
    const bank = texts.map((text, i) => ({ key: `t${i}`, text }));
    return { data: { code: e.code, bank }, solution: e.items.map((x) => bank.find((t) => t.text === x)!.key) };
  }
  const bins = Object.keys(e.groups);
  const { bank } = deal(Object.values(e.groups).flat());
  return { data: { code: e.code, bins, bank }, solution: bank.map((t) => bins.findIndex((b) => e.groups[b].includes(t.text))) };
}

/** A learner's answer as an array of the right length, or null. */
export function readAnswer(answer: string, length: number): Solution | null {
  try {
    const a: unknown = JSON.parse(answer);
    return Array.isArray(a) && a.length === length && a.every((x) => typeof x === "string" || typeof x === "number") ? a : null;
  } catch {
    return null;
  }
}

/** 1 when everything is right. Part marks stay below a pass: 3 of 4 in place is not "correct". */
export function scoreTask(answer: string, solution: Solution): number {
  const a = readAnswer(answer, solution.length);
  if (!a) return 0;
  const right = a.filter((x, i) => x === solution[i]).length / solution.length;
  return right === 1 ? 1 : Math.min(right, 0.6);
}
