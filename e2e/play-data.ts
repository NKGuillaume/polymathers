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
export type PlayedLesson = { slug: string; isPlayed: boolean; figures: Figure[]; questions: Played[] };

const isPlayed = (file: string) => FOLDERS.includes(path.basename(path.dirname(file)));

export function playedLessons() {
  const { lessons } = loadContent(path.resolve("content"));
  const all = lessons
    .map((lesson) => ({
      slug: lesson.slug,
      figures: lesson.sections.flatMap((section) => section.figures ?? []),
      isPlayed: isPlayed(lesson.file),
      questions: lesson.exercises.filter((exercise) => exercise.format !== "text").map((exercise): Played => {
        const slug = exerciseSlug(lesson.slug, exercise);
        const base = { slug, concept: exercise.concept, format: exercise.format };
        if (exercise.format === "numeric") return { ...base, options: null, key: { value: exercise.answer } };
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
  return { played: all.filter((lesson) => lesson.isPlayed) satisfies PlayedLesson[], questions: new Map(all.flatMap((lesson) => lesson.questions.map((q) => [q.slug, q] as const))) };
}
