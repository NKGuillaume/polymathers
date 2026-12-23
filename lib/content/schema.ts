import { z } from "zod";
import type { Figure } from "./figure";
import { blanksIn } from "./task";

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be a lowercase slug");

export const SourceSchema = z.object({
  slug,
  title: z.string().min(1),
  authors: z.array(z.string()).optional(),
  publisher: z.string().optional(),
  license: z.enum(["public-domain", "cc-by", "cc-by-sa", "cc-by-nc", "cc-by-nc-sa"]),
  url: z.string().optional(),
  attribution: z.string().optional(),
  ai_allowed: z.boolean(),
});
export type Source = z.infer<typeof SourceSchema>;

export const SubjectSchema = z.object({ slug, name: z.string().min(1) });
export type Subject = z.infer<typeof SubjectSchema>;

export const ConceptSchema = z.object({
  slug,
  name: z.string().min(1),
  definition: z.string().optional(),
  prereqs: z.array(slug).default([]),
});
export type Concept = z.infer<typeof ConceptSchema>;

export const PathwaySchema = z.object({
  slug,
  title: z.string().min(1),
  objectives: z.array(z.string()).default([]),
  source: slug, // stored as pathways.source_id
});
export type Pathway = z.infer<typeof PathwaySchema>;

export const RubricSchema = z
  .array(z.object({ criterion: z.string().min(1), weight: z.number().min(0), description: z.string() }))
  .min(1)
  .refine((r) => Math.abs(r.reduce((a, c) => a + c.weight, 0) - 1) <= 0.001, "rubric weights must sum to 1");
export type Rubric = z.infer<typeof RubricSchema>;

const exerciseBase = {
  key: slug,
  concept: slug,
  kind: z.enum(["check", "exercise", "end_check"]), // end_check: only ever asked by the recall and by reviews
  stage: z.enum(["recall", "apply", "connect"]).optional(),
  dimension: z.enum(["recall", "comprehension", "application", "analysis", "synthesis"]),
  prompt: z.string().min(1),
  reference_answer: z.string().min(1), // for choice and numeric: the explanation shown after answering
  difficulty: z.number().int().min(1).max(5),
};
const words = z.array(z.string().min(1));
const same = (x: string) => (x.trim() && Number.isFinite(Number(x)) ? String(Number(x)) : x.trim()); // 2 and 2.0 are one answer
const differ = (xs: string[]) => new Set(xs.map(same)).size === xs.length;
const DOTS = /^\s*(\.|·)(\s|·|$)/m;
const indented = (e: { code: boolean }, ...xs: string[]) => !e.code || !xs.some((x) => DOTS.test(x));
const SPACES = "code is indented with a dot, which learners would see: use real spaces after the marker";
const taskBase = { ...exerciseBase, code: z.boolean().default(false) }; // code: shown with its spacing, no markdown
export const ExerciseSchema = z.preprocess(
  (e) => (e && typeof e === "object" && !("format" in e) ? { ...e, format: "text" } : e),
  z.discriminatedUnion("format", [
    z.object({ ...exerciseBase, format: z.literal("text"), rubric: RubricSchema }),
    z.object({
      ...exerciseBase,
      format: z.literal("choice"),
      options: z
        .array(z.object({ text: z.string().min(1), correct: z.boolean().default(false), note: z.string().optional() }))
        .min(2)
        .max(6)
        .refine((o) => o.filter((x) => x.correct).length === 1, "exactly one option must be correct")
        .refine((o) => o.every((x) => x.correct || x.note), "every wrong option needs a note saying why")
        .refine((o) => new Set(o.map((x) => x.text)).size === o.length, "options must differ"),
    }),
    z.object({ ...exerciseBase, format: z.literal("numeric"), answer: z.number(), tolerance: z.number().min(0), unit: z.string().optional() }),
    z
      .object({ ...taskBase, format: z.literal("blanks"), text: z.string().min(1), decoys: words.default([]) }) // text: each {{answer}} is a gap
      .refine((e) => blanksIn(e.text).length > 0 && blanksIn(e.text).every((w) => w.trim()), "blanks needs at least one {{answer}}")
      .refine((e) => differ([...blanksIn(e.text), ...e.decoys]), "answers and decoys must differ (2 and 2.0 count as the same)")
      .refine((e) => indented(e, e.text), SPACES),
    z
      .object({ ...taskBase, format: z.literal("fix"), lines: words.min(2).max(8), wrong: z.number().int().min(0), fix: z.string().min(1), decoys: words.min(1) }) // wrong: index of the mistaken line
      .refine((e) => e.wrong < e.lines.length, "wrong must be the index of a line")
      .refine((e) => differ([e.fix, ...e.decoys]) && e.lines[e.wrong] !== e.fix, "the fix, the decoys and the wrong line must differ")
      .refine((e) => indented(e, ...e.lines, e.fix, ...e.decoys), SPACES),
    z.object({ ...taskBase, format: z.literal("order"), items: words.min(3).max(7).refine(differ, "items must differ") }).refine((e) => indented(e, ...e.items), SPACES),
    z
      .object({ ...taskBase, format: z.literal("sort"), groups: z.record(z.string(), words.min(1)) })
      .refine((e) => Object.keys(e.groups).length >= 2 && Object.keys(e.groups).length <= 3, "sort needs 2 or 3 groups")
      .refine((e) => differ(Object.values(e.groups).flat()), "items must differ"),
  ]),
);
export type Exercise = z.infer<typeof ExerciseSchema>;
export type Stage = "recall" | "apply" | "connect";
/** Book exercises carry no stage: explaining an idea is recall, using it is apply.
 * A lesson's own tasks come minutes after the text, so they never show more than recall, whatever they ask. */
export const stageOf = (e: Pick<Exercise, "stage" | "dimension" | "kind">): Stage =>
  e.kind === "check" ? "recall" : (e.stage ?? (e.dimension === "recall" || e.dimension === "comprehension" ? "recall" : "apply"));

export const LessonFrontMatterSchema = z.object({
  slug,
  title: z.string().min(1),
  objectives: z.array(z.string()).default([]),
  concepts: z.array(slug).default([]),
  exercises: z.array(ExerciseSchema).default([]),
});

export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];
/** markdown is the intermediate text; a section can also hold a beginner and an advanced version of the same idea.
 * short: a brief version for the step-by-step lesson only; the full reading page leaves it out. */
export type Section = { key: string; title: string; locator: string; markdown: string; concept?: string; short?: true; levels?: Partial<Record<Level, string>>; figures?: Figure[] };
export type LessonDoc = z.infer<typeof LessonFrontMatterSchema> & {
  subject: string;
  pathway: string;
  position: number;
  file: string; // relative to content root
  sections: Section[];
};
export const exerciseSlug = (lesson: string, key: string) => `${lesson}--${key}`;
