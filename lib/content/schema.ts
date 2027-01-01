import { z } from "zod";
import type { Figure } from "./figure";
import { steppedProblems, steppedShape } from "./stepped";
import { blanksIn, followsRules, joins, mustFollow, pairsOf, plainCode, smallNumber } from "./task";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be a lowercase slug");
const filled = z.string().regex(/\S/, "must not be blank");
const slugsOnce = z.array(slug).superRefine((slugs, ctx) => {
  const twice = new Set(slugs.filter((one, i) => slugs.indexOf(one) !== i));
  for (const one of twice) ctx.addIssue({ code: "custom", message: `"${one}" is listed twice` });
});
const SMALLEST_ANSWER = 1e-6;

export const SourceSchema = z.strictObject({
  slug,
  title: filled,
  authors: z.array(z.string()).optional(),
  publisher: z.string().optional(),
  license: z.enum(["public-domain", "cc-by", "cc-by-sa", "cc-by-nc", "cc-by-nc-sa"]),
  url: z.string().optional(),
  attribution: z.string().optional(),
  ai_allowed: z.boolean(),
});
export type Source = z.infer<typeof SourceSchema>;

export const SubjectSchema = z.strictObject({ slug, name: filled });
export type Subject = z.infer<typeof SubjectSchema>;

export const ConceptSchema = z.strictObject({
  slug,
  name: filled,
  definition: z.string().optional(),
  prereqs: slugsOnce.default([]),
  related: z.array(slug).default([]),
});
export type Concept = z.infer<typeof ConceptSchema>;

export const PathwaySchema = z.strictObject({
  slug,
  title: filled,
  objectives: z.array(z.string()).default([]),
  source: slug,
});
export type Pathway = z.infer<typeof PathwaySchema>;

const SECOND_UNIT = 2;
export const UnitSchema = z.strictObject({ pathway: slug, unit: z.number().int().min(SECOND_UNIT) });
export type Unit = z.infer<typeof UnitSchema>;

export const RubricSchema = z
  .array(z.object({ criterion: z.string().min(1), weight: z.number().min(0), description: z.string() }))
  .min(1)
  .refine((r) => Math.abs(r.reduce((a, c) => a + c.weight, 0) - 1) <= 0.001, "rubric weights must sum to 1");
export type Rubric = z.infer<typeof RubricSchema>;

const exerciseBase = {
  key: slug,
  concept: slug,
  kind: z.enum(["check", "exercise", "end_check"]),
  case_of: slug.optional(),
  stage: z.enum(["recall", "apply", "distinguish", "transfer", "connect"]).optional(),
  setting: z.enum(["design", "review", "incident"]).optional(),
  dimension: z.enum(["recall", "comprehension", "application", "analysis", "synthesis"]),
  prompt: filled,
  reference_answer: filled,
  difficulty: z.number().int().min(1).max(5),
};
const words = z.array(filled);
const same = (x: string) => (x.trim() && Number.isFinite(Number(x)) ? String(Number(x)) : x.trim());
const differ = (xs: string[]) => new Set(xs.map(same)).size === xs.length;
const DOTS = /^\s*(\.|·)(\s|·|$)/m;
const indented = (e: { code: boolean }, ...xs: string[]) => !e.code || !xs.some((x) => DOTS.test(x));
const SPACES = "code is indented with a dot, which learners would see: use real spaces after the marker";
const LONGEST_LINK_ITEM = 48;
const isPairOf = (items: string[]) => ([one, other]: [string, string]) => one !== other && items.includes(one) && items.includes(other);
const reply = z.strictObject({ piece: z.string().min(1), gap: z.number().int().min(1).optional(), before: z.string().min(1).optional(), note: z.string().min(1) });
const taskBase = { ...exerciseBase, code: z.boolean().default(false), replies: z.array(reply).default([]) };
export const ExerciseSchema = z.preprocess(
  (e) => (e && typeof e === "object" && !("format" in e) ? { ...e, format: "text" } : e),
  z.discriminatedUnion("format", [
    z.strictObject({ ...exerciseBase, format: z.literal("text"), rubric: RubricSchema }),
    z.strictObject({
      ...exerciseBase,
      format: z.literal("choice"),
      options: z
        .array(z.strictObject({ text: filled, correct: z.boolean().default(false), note: z.string().optional() }))
        .min(2)
        .max(6)
        .refine((o) => o.filter((x) => x.correct).length === 1, "exactly one option must be correct")
        .refine((o) => o.every((x) => x.correct || x.note), "every wrong option needs a note saying why")
        .refine((o) => new Set(o.map((x) => x.text)).size === o.length, "options must differ"),
    }),
    z.strictObject({ ...exerciseBase, format: z.literal("numeric"), answer: z.number().refine((n) => n === 0 || Math.abs(n) >= SMALLEST_ANSWER, `too small: 0 would count as right. Ask in a smaller unit, so the answer is at least ${SMALLEST_ANSWER}`), tolerance: z.number().min(0), unit: z.string().optional() }),
    z
      .strictObject({ ...taskBase, format: z.literal("blanks"), text: filled, decoys: words.default([]), typed: z.boolean().default(false), accept: z.array(words).default([]) })
      .refine((e) => blanksIn(e.text).length > 0 && blanksIn(e.text).every((w) => w.trim()), "blanks needs at least one {{answer}}")
      .refine((e) => differ([...blanksIn(e.text), ...e.decoys]), "answers and decoys must differ (2 and 2.0 count as the same)")
      .refine((e) => indented(e, e.text), SPACES)
      .refine((e) => !e.typed || e.kind === "end_check", "typed gaps belong in the checkpoint and reviews: a lesson's own task shows its word bank")
      .refine((e) => !e.accept.length || (e.typed && e.accept.length === blanksIn(e.text).length), "accept needs typed: true and one list for each gap")
      .refine((e) => !e.accept.flat().some((x) => e.decoys.some((d) => plainCode(d) === plainCode(x))), "an accepted answer is also a decoy")
      .refine((e) => !e.typed || e.code || !blanksIn(e.text).some((w) => e.decoys.some((d) => smallNumber(plainCode(w)) !== null && smallNumber(plainCode(d)) === smallNumber(plainCode(w)))), "a decoy is the answer number in another spelling")
      .refine((e) => e.replies.every((r) => !r.before && [...blanksIn(e.text), ...e.decoys].includes(r.piece) && (r.gap ?? 1) <= blanksIn(e.text).length), "a reply names a piece or gap that is not there")
      .refine((e) => !e.replies.some((r) => (r.gap ? blanksIn(e.text)[r.gap - 1] === r.piece : blanksIn(e.text).includes(r.piece))), "a reply to a right answer: give the gap where the piece is wrong"),
    z
      .strictObject({ ...taskBase, format: z.literal("fix"), lines: words.min(2).max(8), wrong: z.number().int().min(0), fix: filled, decoys: words.min(1) })
      .refine((e) => e.wrong < e.lines.length, "wrong must be the index of a line")
      .refine((e) => differ([e.fix, ...e.decoys]) && e.lines[e.wrong] !== e.fix, "the fix, the decoys and the wrong line must differ")
      .refine((e) => indented(e, ...e.lines, e.fix, ...e.decoys), SPACES)
      .refine((e) => e.replies.every((r) => !r.gap && !r.before && e.decoys.includes(r.piece)), "a reply must name a decoy"),
    z
      .strictObject({ ...taskBase, format: z.literal("order"), items: words.min(3).max(7), decoys: words.max(3).default([]), before: z.array(z.tuple([filled, filled])).min(1).optional() })
      .refine((e) => differ([...e.items, ...e.decoys]), "items must differ")
      .refine((e) => indented(e, ...e.items, ...e.decoys), SPACES)
      .refine((e) => !e.before || (e.before.flat().every((piece) => e.items.includes(piece)) && followsRules(e.items, e.before)), "before names two items, and the items as listed keep to it")
      .refine((e) => !e.before || e.items.some((item, i) => i > 0 && !mustFollow(item, e.items[i - 1], e.before!)), "before leaves only one right order: take it out")
      .refine((e) => !e.before || e.replies.every((r) => !r.before || mustFollow(r.piece, r.before, e.before!)), "a reply says that a piece must follow another, but before does not")
      .refine((e) => e.decoys.every((d) => e.replies.some((r) => r.piece === d)), "every wrong piece needs a reply saying why")
      .refine((e) => e.replies.every((r) => !r.gap && (r.before ? e.items.indexOf(r.before) >= 0 && e.items.indexOf(r.piece) > e.items.indexOf(r.before) : e.decoys.includes(r.piece))), "a reply names a wrong piece, or a piece placed before one that it must follow"),
    z
      .strictObject({ ...taskBase, format: z.literal("sort"), groups: z.record(z.string(), words.min(1)) })
      .refine((e) => Object.keys(e.groups).length >= 2 && Object.keys(e.groups).length <= 3, "sort needs 2 or 3 groups")
      .refine((e) => differ(Object.values(e.groups).flat()), "items must differ")
      .refine((e) => !Object.keys(e.groups).some((g) => g.trim().toLowerCase() === "check"), 'a group cannot be named "Check": it clashes with the Check button')
      .refine((e) => e.replies.every((r) => !r.gap && !r.before && Object.values(e.groups).flat().includes(r.piece)), "a reply must name an item"),
    z
      .strictObject({ ...exerciseBase, format: z.literal("link"), items: z.array(filled.max(LONGEST_LINK_ITEM)).min(3).max(8), links: z.array(z.tuple([filled, filled])).min(1), replies: z.array(z.strictObject({ piece: filled, to: filled, note: filled })).default([]) })
      .refine((e) => differ(e.items), "items must differ")
      .refine((e) => e.links.every(isPairOf(e.items)), "a link joins two different items of the list")
      .refine((e) => e.links.every((link, i) => e.links.findIndex(joins(link)) === i), "the same two items are linked twice")
      .refine((e) => e.links.length < pairsOf(e.items).length, "everything is linked to everything: leave a pair that does not belong")
      .refine((e) => e.replies.every((r) => isPairOf(e.items)([r.piece, r.to])), "a reply names two different items of the list"),
    z.strictObject({ ...exerciseBase, ...steppedShape }).superRefine((e, ctx) => {
      if (e.kind === "end_check") ctx.addIssue({ code: "custom", message: "a steps question shows an answer after each part, so it belongs inside a lesson (check)" });
      for (const message of steppedProblems(e)) ctx.addIssue({ code: "custom", message });
    }),
  ]),
);
export type Exercise = z.infer<typeof ExerciseSchema>;
export type Stage = "recall" | "apply" | "distinguish" | "transfer" | "connect";
export const stageOf = (e: Pick<Exercise, "stage" | "dimension" | "kind">): Stage =>
  e.kind === "check" ? "recall" : (e.stage ?? (e.dimension === "recall" || e.dimension === "comprehension" ? "recall" : "apply"));

export const LessonFrontMatterSchema = z.strictObject({
  slug,
  title: filled,
  objectives: z.array(z.string()).default([]),
  concepts: slugsOnce.min(1, "a lesson teaches at least one idea"),
  exercises: z.array(ExerciseSchema).default([]),
  retired: slugsOnce.default([]),
});

export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];
export type Section = { key: string; title: string; locator: string; markdown: string; concept?: string; short?: true; levels?: Partial<Record<Level, string>>; figures?: Figure[] };
export type LessonDoc = z.infer<typeof LessonFrontMatterSchema> & {
  subject: string;
  pathway: string;
  position: number;
  file: string;
  sections: Section[];
};
const CHECKPOINT_TITLE = "Checkpoint:";
export const isCheckpoint = ({ title }: { title: string }) => title.startsWith(CHECKPOINT_TITLE);
const JOINT = "--";
export const exerciseSlug = (lesson: string, { key, case_of }: { key: string; case_of?: string }) => [lesson, case_of, key].filter(Boolean).join(JOINT);
export const isRetired = (question: string, { slug: lesson, retired }: Pick<LessonDoc, "slug" | "retired">) => retired.some((key) => `${question}${JOINT}`.startsWith(lesson + JOINT + key + JOINT));
export const taskOfCase = (question: string) => {
  const [lesson, task, key] = question.split(JOINT);
  return key ? lesson + JOINT + task : null;
};
