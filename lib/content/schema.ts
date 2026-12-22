import { z } from "zod";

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
  ]),
);
export type Exercise = z.infer<typeof ExerciseSchema>;
export type Stage = "recall" | "apply" | "connect";
/** Book exercises carry no stage: explaining an idea is recall, using it is apply. */
export const stageOf = (e: Pick<Exercise, "stage" | "dimension">): Stage =>
  e.stage ?? (e.dimension === "recall" || e.dimension === "comprehension" ? "recall" : "apply");

export const LessonFrontMatterSchema = z.object({
  slug,
  title: z.string().min(1),
  objectives: z.array(z.string()).default([]),
  concepts: z.array(slug).default([]),
  exercises: z.array(ExerciseSchema).default([]),
});

export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];
/** markdown is the intermediate text; a section can also hold a beginner and an advanced version of the same idea. */
export type Section = { key: string; title: string; locator: string; markdown: string; concept?: string; levels?: Partial<Record<Level, string>> };
export type LessonDoc = z.infer<typeof LessonFrontMatterSchema> & {
  subject: string;
  pathway: string;
  position: number;
  file: string; // relative to content root
  sections: Section[];
};
export const exerciseSlug = (lesson: string, key: string) => `${lesson}--${key}`;
