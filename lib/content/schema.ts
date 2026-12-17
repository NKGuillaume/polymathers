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

export const ExerciseSchema = z.object({
  key: slug,
  concept: slug,
  kind: z.enum(["check", "exercise", "end_check"]),
  dimension: z.enum(["recall", "comprehension", "application", "analysis", "synthesis"]),
  prompt: z.string().min(1),
  rubric: RubricSchema,
  reference_answer: z.string().min(1),
  difficulty: z.number().int().min(1).max(5),
});
export type Exercise = z.infer<typeof ExerciseSchema>;

export const LessonFrontMatterSchema = z.object({
  slug,
  title: z.string().min(1),
  objectives: z.array(z.string()).default([]),
  concepts: z.array(slug).default([]),
  exercises: z.array(ExerciseSchema).default([]),
});

export type Section = { key: string; title: string; locator: string; markdown: string };
export type LessonDoc = z.infer<typeof LessonFrontMatterSchema> & {
  subject: string;
  pathway: string;
  position: number;
  file: string; // relative to content root
  sections: Section[];
};
export const exerciseSlug = (lesson: string, key: string) => `${lesson}--${key}`;
