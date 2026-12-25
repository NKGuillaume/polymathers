import path from "node:path";
import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const MAX_RECALL_CHOICE_SHARE = 1 / 4;

const LESSONS_ABOVE_THE_LIMIT_BEFORE_IT: Record<string, number> = {
  "ai-engineering": 10,
  "algebra": 6,
  "code-hidden-language": 6,
  "code-patterns": 36,
  "computer-systems": 6,
  "data-intensive-applications": 42,
  "data-structures-and-algorithms": 8,
  "databases-and-sql": 6,
  "discrete-mathematics": 14,
  "hello-world-algorithms": 6,
  "how-ai-works": 7,
  "how-computing-systems-work": 3,
  "how-the-web-works": 6,
  "how-to-prove-it": 8,
  "human-problem-solving": 10,
  "linear-algebra": 8,
  "meditations": 5,
  "mind-and-behaviour": 7,
  "motion-and-forces": 6,
  "philosophy-of-software-design": 6,
  "pragmatic-programmer": 6,
  "probability-and-statistics": 6,
  "programming-foundations": 6,
  "system-design": 13,
  "system-design-interview": 13,
  "the-republic": 6,
  "thinking-clearly": 6,
  "understanding-the-derivative": 8,
};

type Lesson = { pathway: string; slug: string; exercises: { stage?: string; format?: string }[] };

function aboveLimit(lessons: Lesson[]): Record<string, number> {
  const count: Record<string, number> = {};
  for (const { pathway, exercises } of lessons) {
    const recall = exercises.filter((e) => e.stage === "recall");
    const choices = recall.filter((e) => e.format === "choice").length;
    if (choices > recall.length * MAX_RECALL_CHOICE_SHARE) count[pathway] = (count[pathway] ?? 0) + 1;
  }
  return count;
}

const pathwaysWithNewOnes = (lessons: Lesson[], before: Record<string, number>) =>
  Object.entries(aboveLimit(lessons)).filter(([pathway, now]) => now > (before[pathway] ?? 0)).map(([pathway]) => pathway);

const lesson = (pathway: string, ...formats: string[]): Lesson => ({ pathway, slug: pathway, exercises: formats.map((format) => ({ stage: "recall", format })) });

it("finds a new lesson above the limit, in a new pathway and in an old one", () => {
  const atLimit = ["choice", "blanks", "numeric", "blanks"];
  const above = ["choice", "choice", "blanks", "blanks"];
  const before = { old: 1 };
  expect(pathwaysWithNewOnes([lesson("old", ...above), lesson("old", ...atLimit), lesson("new", ...atLimit)], before)).toEqual([]);
  expect(pathwaysWithNewOnes([lesson("old", ...above), lesson("old", ...above), lesson("new", ...above)], before)).toEqual(["old", "new"]);
});

it("new lessons keep multiple choice to 1 in 4 of their recall questions", () => {
  const { lessons } = loadContent(path.resolve(__dirname, "../../content"));
  expect(lessons.length).toBeGreaterThan(0);
  expect(pathwaysWithNewOnes(lessons, LESSONS_ABOVE_THE_LIMIT_BEFORE_IT)).toEqual([]);
});
