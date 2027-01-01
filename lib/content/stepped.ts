import { z } from "zod";
import { CodeSchema } from "./ask";
import { samePoint, snapTo } from "@/lib/plane";
import { PlaneSchema, PointSchema } from "./plane";
import { encodeKeys, encodePoint, NOTHING_WRONG, type PartData, type PartKey, type SteppedData } from "./step-parts";
import { followsRules, mustFollow, plainCode, shuffle, TYPED, type Rule, type Token } from "./task";

const words = z.string().regex(/\S/, "must not be blank");
const noted = z.strictObject({ t: words, note: words });
const partBase = { ask: words, reply: words };
const GAP = /\{\{(.+?)\}\}/;
const gapFilled = (text: string, piece = "{{}}") => text.replace(GAP, () => piece);
const acceptedLines = ({ text, typed }: { text: string; typed: string[] }) => [text.replace(GAP, "$1"), ...typed].map(plainCode);

const PartSchema = z.discriminatedUnion("kind", [
  z
    .strictObject({ ...partBase, kind: z.literal("choice"), right: z.array(words).min(1).max(2), wrong: z.array(noted).min(1).max(4), inOrder: z.array(words).optional() })
    .refine(({ right, wrong }) => new Set([...right, ...wrong.map((one) => one.t)]).size === right.length + wrong.length, "options must differ")
    .refine(({ right, wrong, inOrder }) => !inOrder || inOrder.toSorted().join("|") === [...right, ...wrong.map((one) => one.t)].toSorted().join("|"), "inOrder lists exactly the options"),
  z.strictObject({ ...partBase, kind: z.literal("line"), right: z.number().int().min(NOTHING_WRONG), miss: words, isLog: z.boolean().optional() }).refine((line) => !line.isLog || line.right !== NOTHING_WRONG, "a log line is the evidence, so one of them is right"),
  z
    .strictObject({ ...partBase, kind: z.literal("fix"), text: words, tiles: z.array(noted).min(1).max(4), typed: z.array(words).default([]), slips: z.array(noted).default([]) })
    .refine(({ text }) => text.split(GAP).length === 3, "a fix has exactly one {{gap}}")
    .refine(({ text, tiles }) => { const all = [GAP.exec(text)?.[1] ?? "", ...tiles.map((tile) => tile.t)].map(plainCode); return new Set(all).size === all.length; }, "the tiles must differ")
    .refine((fix) => ![...fix.slips.map((slip) => slip.t), ...fix.tiles.map((tile) => gapFilled(fix.text, tile.t))].some((wrong) => acceptedLines(fix).includes(plainCode(wrong))), "a line is both accepted and wrong"),
  z
    .strictObject({ ...partBase, kind: z.literal("number"), right: z.number(), tolerance: z.number().min(0).default(0), slips: z.array(z.strictObject({ t: z.number(), note: words })).default([]) })
    .refine(({ right, tolerance, slips }) => slips.every((slip) => Math.abs(slip.t - right) > tolerance), "a right number is also a slip"),
  z
    .strictObject({ ...partBase, kind: z.literal("place"), right: PointSchema, start: PointSchema, t: words, slips: z.array(z.strictObject({ t: PointSchema, note: words })).default([]) })
    .refine(({ right, start, slips }) => ![start, ...slips.map((slip) => slip.t)].some((point) => samePoint(point, right)), "the tip starts on the answer, or a slip is the answer"),
  z
    .strictObject({ ...partBase, kind: z.literal("order"), right: z.array(words).min(3).max(6), wrong: z.array(noted).max(2).default([]), before: z.array(z.tuple([words, words])).min(1).optional(), slips: z.array(z.strictObject({ t: words, before: words, note: words })).default([]) })
    .refine(({ right, wrong }) => new Set([...right, ...wrong.map((one) => one.t)]).size === right.length + wrong.length, "the pieces must differ")
    .refine(({ right, slips }) => slips.every((slip) => right.includes(slip.before) && right.indexOf(slip.t) > right.indexOf(slip.before)), "a slip names a piece placed before one that it must follow")
    .refine(({ right, before }) => !before || (before.flat().every((piece) => right.includes(piece)) && followsRules(right, before)), "before names two pieces, and the pieces as listed keep to it")
    .refine(({ right, before }) => !before || right.some((piece, i) => i > 0 && !mustFollow(piece, right[i - 1], before)), "before leaves only one right order: take it out")
    .refine(({ before, slips }) => !before || slips.every((slip) => mustFollow(slip.t, slip.before, before)), "a slip says that a piece must follow another, but before does not"),
]);
type Part = z.infer<typeof PartSchema>;

const PARTS_MAX = 4;
export const steppedShape = {
  format: z.literal("steps"),
  plane: PlaneSchema.optional(),
  code: CodeSchema.optional(),
  confidence: z.boolean().default(false),
  solved: z.array(words).min(1).max(4),
  parts: z.array(PartSchema).min(1).max(PARTS_MAX),
};
export const SteppedSchema = z.strictObject(steppedShape);
export type Stepped = z.infer<typeof SteppedSchema>;

export function steppedProblems({ plane, code, parts }: Stepped): string[] {
  const problems: string[] = [];
  if (parts.filter((part) => part.kind === "line").length > 1) problems.push("only one part can ask for a line");
  for (const part of parts) {
    if (part.kind === "line" && part.right > (code?.length ?? 0)) problems.push("line points past the end of the code");
    if (part.kind === "line" && !code) problems.push("a line part needs code");
    if (part.kind === "place" && !plane) problems.push("a place part needs a plane");
    if (part.kind === "place" && plane && [part.right, part.start].some((point) => !samePoint(point, snapTo(plane, point)))) problems.push("a place lies outside the picture or between its lines");
  }
  return problems;
}

function dealPart(part: Part, seed: string): { data: PartData; key: PartKey } {
  const { ask, reply } = part;
  const deal = (texts: string[], inOrder = shuffle(texts, seed)) => {
    const bank = inOrder.map((text, i): Token => ({ key: `t${i}`, text }));
    return { bank, key: (text: string) => bank.find((token) => token.text === text)!.key };
  };
  if (part.kind === "choice") {
    const texts = [...part.right, ...part.wrong.map((one) => one.t)];
    const { bank, key } = deal(texts, part.inOrder);
    return {
      data: { kind: "choice", ask, take: part.right.length, bank },
      key: { right: encodeKeys(part.right.map(key)), reply, notes: Object.fromEntries(part.wrong.map((one) => [key(one.t), one.note])) },
    };
  }
  if (part.kind === "line") return { data: { kind: "line", ask, ...(part.isLog && { isLog: true }) }, key: { right: String(part.right), reply, miss: part.miss } };
  if (part.kind === "fix") {
    const answer = GAP.exec(part.text)![1];
    const { bank, key } = deal([answer, ...part.tiles.map((tile) => tile.t)]);
    const typedNotes = [...part.slips, ...part.tiles.map((tile) => ({ t: gapFilled(part.text, tile.t), note: tile.note }))];
    return {
      data: { kind: "fix", ask, text: gapFilled(part.text), bank },
      key: {
        right: key(answer),
        reply,
        accept: acceptedLines(part),
        notes: { ...Object.fromEntries(part.tiles.map((tile) => [key(tile.t), tile.note])), ...Object.fromEntries(typedNotes.map((slip) => [TYPED + plainCode(slip.t), slip.note])) },
      },
    };
  }
  if (part.kind === "number") return { data: { kind: "number", ask }, key: { right: String(part.right), reply, value: part.right, tolerance: part.tolerance, notes: Object.fromEntries(part.slips.map((slip) => [String(slip.t), slip.note])) } };
  if (part.kind === "place") return { data: { kind: "place", ask, start: part.start, t: part.t }, key: { right: encodePoint(part.right), reply, notes: Object.fromEntries(part.slips.map((slip) => [encodePoint(slip.t), slip.note])) } };
  const texts = [...part.right, ...part.wrong.map((one) => one.t)];
  const shuffled = shuffle(texts, seed);
  const { bank, key } = deal(texts, part.before && followsRules(shuffled, part.before) ? shuffled.toReversed() : shuffled);
  const before = part.before?.map(([first, later]): Rule => [key(first), key(later)]);
  const isSolved = !before && part.right.every((text, i) => bank[i].text === text);
  const dealt = isSolved ? bank.map((token, i) => ({ ...token, text: bank[(i + 1) % bank.length].text })) : bank;
  const keyOf = isSolved ? (text: string) => dealt.find((token) => token.text === text)!.key : key;
  return {
    data: { kind: "order", ask, ...(before && { isLoose: true }), ...(part.wrong.length && { use: part.right.length }), bank: dealt },
    key: { right: JSON.stringify(part.right.map(keyOf)), reply, ...(before && { before }), replies: [...part.wrong.map((one) => ({ piece: keyOf(one.t), note: one.note })), ...part.slips.map((slip) => ({ piece: keyOf(slip.t), before: keyOf(slip.before), note: slip.note }))] },
  };
}

export function toStepped(stepped: Stepped, seed: string): { data: SteppedData; parts: PartKey[] } {
  const dealt = stepped.parts.map((part, i) => dealPart(part, `${seed}/${i}`));
  const { plane, code, confidence, solved } = stepped;
  return { data: { ...(plane && { plane }), ...(code && { code }), confidence, solved, parts: dealt.map((one) => one.data) }, parts: dealt.map((one) => one.key) };
}
