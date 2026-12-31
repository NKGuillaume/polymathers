import path from "node:path";
import type { Figure } from "../lib/content/figure";
import { loadContent } from "../lib/content/load";
import { exerciseSlug } from "../lib/content/schema";
import { toStepped } from "../lib/content/stepped";
import { toTask } from "../lib/content/task";

export const FOLDERS = ["least-squares-fits", "svd-and-pca"];
const KEYS = "abcdef";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Played = { slug: string; concept: string; format: string; options: any; key: any };
export type PlayedLesson = { slug: string; figures: Figure[]; questions: Played[] };

export function playedLessons(): PlayedLesson[] {
  const { lessons } = loadContent(path.resolve("content"));
  return lessons
    .filter((lesson) => FOLDERS.includes(path.basename(path.dirname(lesson.file))))
    .map((lesson) => ({
      slug: lesson.slug,
      figures: lesson.sections.flatMap((section) => section.figures ?? []),
      questions: lesson.exercises.map((exercise): Played => {
        const slug = exerciseSlug(lesson.slug, exercise);
        const base = { slug, concept: exercise.concept, format: exercise.format };
        if (exercise.format === "numeric") return { ...base, options: null, key: { value: exercise.answer } };
        if (exercise.format === "text") throw new Error("no written answers here");
        if (exercise.format === "steps") {
          const { data, parts } = toStepped(exercise, slug);
          return { ...base, options: data, key: { parts } };
        }
        if (exercise.format !== "choice") {
          const { data, ...key } = toTask(exercise, slug);
          return { ...base, options: data, key };
        }
        return { ...base, options: exercise.options.map((option, i) => ({ key: KEYS[i], text: option.text })), key: { correct: KEYS[exercise.options.findIndex((option) => option.correct)] } };
      }),
    }));
}
