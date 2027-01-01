import type { Exercise } from "./schema";

export const TASK_FORMATS = ["blanks", "fix", "order", "sort", "link"] as const;
export const RULE_GRADED_FORMATS = ["choice", "numeric", "steps", ...TASK_FORMATS] as const;
export type TaskFormat = (typeof TASK_FORMATS)[number];
export const isTask = (format: string): format is TaskFormat => (TASK_FORMATS as readonly string[]).includes(format);

export type Token = { key: string; text: string };
export type TaskData = { code: boolean; typed?: true; isLoose?: true; use?: number; digits?: boolean[]; text?: string; lines?: string[]; bins?: string[]; bank: Token[] };
export type Solution = (string | number)[];
export type Rule = [first: string, later: string];
export type Reply = { piece: string; at?: number; before?: string; note: string };
export type Typed = { accept: string[][]; bank: Record<string, string>; numbers?: (number | null)[] };

export const plainCode = (s: string) =>
  s.replace(/[\u2018\u2019\u201c\u201d"]/g, "'").replace(/[\u2212\u2013\u2014]/g, "-").trim().replace(/\s+/g, " ").replace(/ ?([^\w ]) ?/g, "$1");

const NUMBER_WORDS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");
const DIGITS = /^\d+$/;

export function smallNumber(s: string): number | null {
  const n = DIGITS.test(s) ? Number(s) : NUMBER_WORDS.indexOf(s.toLowerCase());
  return n >= 0 && n < NUMBER_WORDS.length ? n : null;
}

export const BLANK = /\{\{(.*?)\}\}/g;
export const blanksIn = (text: string) => [...text.matchAll(BLANK)].map((m) => m[1]);

export function shuffle(xs: string[], seed: string): string[] {
  const rank = (s: string) => {
    let h = 2166136261;
    for (const c of seed + "\u0000" + s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return (h ^ (h >>> 13)) >>> 0;
  };
  return xs.toSorted((a, b) => rank(a) - rank(b));
}

export const followsRules = (order: Solution, rules: Rule[]) => rules.every(([first, later]) => order.indexOf(first) < order.indexOf(later));

export function mustFollow(later: string, first: string, rules: Rule[]): boolean {
  const earlier = new Set([later]);
  for (const piece of earlier) for (const [before, after] of rules) if (after === piece) earlier.add(before);
  return first !== later && earlier.has(first);
}

function rightOrders(pieces: Solution, rules: Rule[]): Solution[] {
  if (!pieces.length) return [[]];
  const canComeFirst = pieces.filter((piece) => !rules.some(([first, later]) => later === piece && pieces.includes(first)));
  return canComeFirst.flatMap((piece) => rightOrders(pieces.filter((other) => other !== piece), rules).map((rest) => [piece, ...rest]));
}

const inPlace = (order: Solution, answer: Solution) => order.filter((piece, i) => piece === answer[i]).length;

export function closestRightOrder(answer: Solution, solution: Solution, rules?: Rule[]): Solution {
  if (!rules) return solution;
  const asTheLearnerHadThem = [...new Set(answer), ...solution].filter((piece, i, all) => solution.includes(piece) && all.indexOf(piece) === i);
  return rightOrders(asTheLearnerHadThem, rules).reduce((best, order) => (inPlace(order, answer) > inPlace(best, answer) ? order : best));
}

export const LINKED = 1;
export const NOT_LINKED = 0;
type Pair = [string, string];
export const pairsOf = (pieces: string[]): Pair[] => pieces.flatMap((one, i) => pieces.slice(i + 1).map((other): Pair => [one, other]));
export const joins = ([one, other]: Pair) => ([first, second]: Pair) => (first === one && second === other) || (first === other && second === one);

type Dealt = { data: TaskData; solution: Solution };
export function toTask(e: Extract<Exercise, { format: TaskFormat }>, seed: string): Dealt & { replies?: Reply[]; typed?: Typed; before?: Rule[] } {
  const dealt = dealTask(e, seed);
  const key = (text: string) => dealt.data.bank.find((t) => t.text === text)!.key;
  const replies = e.format === "link" ? e.replies.map(({ piece, to, note }): Reply => ({ piece: key(piece), at: pairsOf(dealt.data.bank.map((token) => token.text)).findIndex(joins([piece, to])), note })) : e.replies.map((r): Reply => ({ piece: key(r.piece), ...(r.gap && { at: r.gap - 1 }), ...(r.before && { before: key(r.before) }), note: r.note }));
  const typed = e.format === "blanks" && e.typed && {
    accept: blanksIn(e.text).map((w, i) => [w, ...(e.accept[i] ?? [])].map(plainCode)),
    bank: Object.fromEntries(dealt.data.bank.map((t) => [plainCode(t.text), t.key])),
    ...(!e.code && { numbers: blanksIn(e.text).map((w) => smallNumber(plainCode(w))) }),
  };
  const before = e.format === "order" && e.before && e.before.map(([first, later]): Rule => [key(first), key(later)]);
  return { ...dealt, ...(replies.length && { replies }), ...(typed && { typed }), ...(before && { before }) };
}

function dealTask(e: Extract<Exercise, { format: TaskFormat }>, seed: string): Dealt {
  const deal = (texts: string[]) => {
    const bank = shuffle(texts, seed).map((text, i) => ({ key: `t${i}`, text }));
    return { bank, key: (text: string) => bank.find((t) => t.text === text)!.key };
  };
  if (e.format === "blanks") {
    const words = blanksIn(e.text);
    const { bank, key } = deal([...words, ...e.decoys]);
    const digits = words.map((w) => DIGITS.test(plainCode(w)));
    return { data: { code: e.code, ...(e.typed && { typed: true as const }), ...(e.typed && digits.includes(true) && { digits }), text: e.text.replace(BLANK, "{{}}"), bank }, solution: words.map(key) };
  }
  if (e.format === "fix") {
    const { bank, key } = deal([e.fix, ...e.decoys]);
    return { data: { code: e.code, lines: e.lines, bank }, solution: [e.wrong, key(e.fix)] };
  }
  if (e.format === "order") {
    let texts = shuffle([...e.items, ...e.decoys], seed);
    if (texts.filter((t) => e.items.includes(t)).every((t, i) => t === e.items[i])) texts = [...texts.filter((t) => t !== e.items[0]), e.items[0]];
    if (e.before && followsRules(texts, e.before)) texts = texts.toReversed();
    const bank = texts.map((text, i) => ({ key: `t${i}`, text }));
    return { data: { code: e.code, ...(e.before && { isLoose: true as const }), ...(e.decoys.length && { use: e.items.length }), bank }, solution: e.items.map((x) => bank.find((t) => t.text === x)!.key) };
  }
  if (e.format === "link") {
    const { bank } = deal(e.items);
    return { data: { code: false, bank }, solution: pairsOf(bank.map((token) => token.text)).map((pair) => (e.links.some(joins(pair)) ? LINKED : NOT_LINKED)) };
  }
  const bins = Object.keys(e.groups);
  const { bank } = deal(Object.values(e.groups).flat());
  return { data: { code: e.code, bins, bank }, solution: bank.map((t) => bins.findIndex((b) => e.groups[b].includes(t.text))) };
}

export function readAnswer(answer: string, length: number): Solution | null {
  try {
    const a: unknown = JSON.parse(answer);
    return Array.isArray(a) && a.length === length && a.every((x) => typeof x === "string" || typeof x === "number") ? a : null;
  } catch {
    return null;
  }
}

const BEST_PARTIAL_SCORE = 0.6;
export function scoreLinks(answer: Solution, solution: Solution): number {
  const isRight = answer.every((link, i) => link === solution[i]);
  const drawnOrDue = solution.filter((link, i) => link === LINKED || answer[i] !== NOT_LINKED).length;
  const drawnAndDue = solution.filter((link, i) => link === LINKED && answer[i] === LINKED).length;
  return isRight ? 1 : Math.min(drawnAndDue / drawnOrDue, BEST_PARTIAL_SCORE);
}

export function scoreTask(answer: string, solution: Solution): number {
  const a = readAnswer(answer, solution.length);
  if (!a) return 0;
  const right = a.filter((x, i) => x === solution[i]).length / solution.length;
  return right === 1 ? 1 : Math.min(right, BEST_PARTIAL_SCORE);
}

export const TYPED = "=";
export const HINTED_SCORE = 0.6;

export function readTyped(answer: string, solution: Solution, typed: Typed): { answer: Solution; hinted: boolean } | null {
  const a = readAnswer(answer, solution.length);
  if (!a) return null;
  const isTyped = (x: string | number): x is string => typeof x === "string" && x.startsWith(TYPED);
  return {
    hinted: !a.every(isTyped),
    answer: a.map((x, i) => {
      if (!isTyped(x)) return x;
      const said = plainCode(x.slice(TYPED.length));
      const number = typed.numbers?.[i] ?? null;
      const right = typed.accept[i].includes(said) || (number !== null && smallNumber(said) === number);
      return right ? solution[i] : Object.hasOwn(typed.bank, said) ? typed.bank[said] : x;
    }),
  };
}

const NOTES_SHOWN = 2;

export function repliesTo(format: TaskFormat, answer: Solution, solution: Solution, replies: Reply[], bank: { key: string }[] = []): string[] {
  const fires = ({ piece, at, before }: Reply) => {
    if (format === "sort") {
      const i = bank.findIndex((t) => t.key === piece);
      return i >= 0 && answer[i] !== solution[i];
    }
    if (format === "link") return answer[at!] !== solution[at!];
    if (before) return answer.includes(piece) && answer.includes(before) && answer.indexOf(piece) < answer.indexOf(before);
    return at === undefined ? answer.some((x, i) => x === piece && x !== solution[i]) : answer[at] === piece && answer[at] !== solution[at];
  };
  return [...new Set(replies.filter(fires).map((r) => r.note))].slice(0, NOTES_SHOWN);
}
