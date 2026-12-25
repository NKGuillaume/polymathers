import path from "node:path";
import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const MAX_RECALL_CHOICE_SHARE = 1 / 4;

const WRITTEN_BEFORE_THE_LIMIT = [
  "ai-engineering", "algebra", "code-hidden-language", "code-patterns", "computer-systems", "data-intensive-applications",
  "data-structures-and-algorithms", "databases-and-sql", "discrete-mathematics", "hello-world-algorithms", "how-ai-works",
  "how-computing-systems-work", "how-the-web-works", "how-to-prove-it", "human-problem-solving", "linear-algebra",
  "meditations", "mind-and-behaviour", "motion-and-forces", "philosophy-of-software-design", "pragmatic-programmer",
  "probability-and-statistics", "programming-foundations", "system-design", "system-design-interview", "the-republic",
  "thinking-clearly", "understanding-the-derivative",
];

type Lesson = { pathway: string; slug: string; exercises: { stage?: string; format?: string }[] };

const overLimit = (lessons: Lesson[]) =>
  lessons
    .filter((l) => !WRITTEN_BEFORE_THE_LIMIT.includes(l.pathway))
    .filter((l) => {
      const recall = l.exercises.filter((e) => e.stage === "recall");
      return recall.filter((e) => e.format === "choice").length > recall.length * MAX_RECALL_CHOICE_SHARE;
    })
    .map((l) => `${l.pathway}/${l.slug}`);

const lesson = (pathway: string, ...formats: string[]): Lesson => ({ pathway, slug: formats.join("-"), exercises: formats.map((format) => ({ stage: "recall", format })) });

it("finds a new lesson with more than 1 in 4 recall questions as multiple choice", () => {
  const atLimit = lesson("new-pathway", "choice", "blanks", "numeric", "blanks");
  const above = lesson("new-pathway", "choice", "choice", "blanks", "blanks");
  const old = lesson("algebra", "choice", "choice", "choice", "choice");
  expect(overLimit([atLimit, above, old])).toEqual(["new-pathway/choice-choice-blanks-blanks"]);
});

it("new pathways keep multiple choice to 1 in 4 of each lesson's recall questions", () => {
  const { lessons } = loadContent(path.resolve(__dirname, "../../content"));
  expect(lessons.length).toBeGreaterThan(0);
  expect(overLimit(lessons)).toEqual([]);
});
