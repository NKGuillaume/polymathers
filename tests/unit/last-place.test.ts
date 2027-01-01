import path from "node:path";
import { describe, expect, it } from "vitest";
import { exerciseSlug, taskOfCase, type Level, type LessonDoc } from "@/lib/content/schema";
import { loadContent } from "@/lib/content/load";
import { lessonLevels, lessonSteps, pageOf } from "@/lib/content/steps";
import { levelsOfVisit, pastOpening, readPlace, type LastPlace } from "@/lib/last-place";

const LONGEST_SAVED_PLACE = 4000;
const LEVELS: Level[] = ["beginner", "intermediate", "advanced"];
const { lessons } = loadContent(path.resolve(__dirname, "../../content"));
const tasksIn = (lesson: LessonDoc) => lesson.exercises.filter((e) => e.kind === "check").map((e) => ({ slug: exerciseSlug(lesson.slug, e), concept: e.concept })).filter((t) => !taskOfCase(t.slug));
const allAt = (lesson: LessonDoc, level: Level) => Object.fromEntries(lesson.concepts.map((concept) => [concept, level]));
const pagesAt = (lesson: LessonDoc, levels: Record<string, Level>) => lessonSteps(lesson.sections, levels, tasksIn(lesson)).map(pageOf);

describe("the explanation level of a half-done lesson", () => {
  it("stays as it was when the learner's own answers change it, so every page is still there", () => {
    for (const lesson of lessons)
      for (const before of LEVELS) {
        const levels = lessonLevels(lesson.sections, allAt(lesson, before));
        const pages = pagesAt(lesson, levels);
        for (const now of LEVELS) {
          const back = levelsOfVisit(lesson.sections, allAt(lesson, now), tasksIn(lesson), { page: pages.at(-1)!, levels });
          if (pages.length > 1) expect(pagesAt(lesson, back), lesson.slug).toEqual(pages);
        }
      }
  });
  it("is chosen again while the learner is still on the first page, as after a missed test-out", () => {
    const lesson = lessons.find((one) => pagesAt(one, allAt(one, "beginner")).join() !== pagesAt(one, allAt(one, "intermediate")).join())!;
    const levels = lessonLevels(lesson.sections, {});
    const [firstPage] = pagesAt(lesson, levels);
    expect(levelsOfVisit(lesson.sections, allAt(lesson, "beginner"), tasksIn(lesson), { page: firstPage, levels })).toEqual(lessonLevels(lesson.sections, allAt(lesson, "beginner")));
    expect(levelsOfVisit(lesson.sections, allAt(lesson, "beginner"), tasksIn(lesson), null)).toEqual(lessonLevels(lesson.sections, allAt(lesson, "beginner")));
  });
});

it("every lesson's place fits in the database", () => {
  const longest = lessons.map((lesson) => {
    const levels = lessonLevels(lesson.sections, allAt(lesson, "intermediate"));
    return Math.max(...pagesAt(lesson, levels).map((page) => JSON.stringify({ page, levels }, null, 1).length));
  });
  expect(Math.max(...longest)).toBeLessThan(LONGEST_SAVED_PLACE);
});

it("a saved place that can't be read counts as none", () => {
  const good: LastPlace = { page: "a/b", levels: { a: "beginner" } };
  expect(readPlace(good)).toEqual(good);
  for (const bad of [null, undefined, "a/b", {}, { page: "a/b" }, { page: 1, levels: {} }, { page: "a/b", levels: { a: "expert" } }]) expect(readPlace(bad)).toBeNull();
});

it("offers Continue after moving beyond the first page of either technical pathway", () => {
  for (const slug of ["needs-and-numbers", "dsa-01-pin-down-the-problem"]) {
    const lesson = lessons.find((item) => item.slug === slug)!;
    const levels = allAt(lesson, "intermediate");
    const [opening, rule, task] = pagesAt(lesson, levels);
    expect(pastOpening(lesson.sections, null, null)).toBe(false);
    expect(pastOpening(lesson.sections, { page: opening, levels }, "prediction")).toBe(false);
    expect(pastOpening(lesson.sections, { page: rule, levels }, "principle")).toBe(true);
    expect(pastOpening(lesson.sections, { page: task, levels }, "principle")).toBe(true);
    expect(pastOpening(lesson.sections, { page: 123 }, "unknown")).toBe(false);
  }
});
