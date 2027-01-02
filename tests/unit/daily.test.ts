import { coreRoute, isCore } from "@/lib/daily-route";
import path from "node:path";
import { begin } from "@/lib/lesson-flow";
import { expect, it } from "vitest";
import { dailyOpenings, practicePerSitting } from "@/lib/content/daily";
import { FigureSchema } from "@/lib/content/figure";
import { loadContent } from "@/lib/content/load";
import { exerciseSlug } from "@/lib/content/schema";
import { lessonSteps, pageOf } from "@/lib/content/steps";

const lessons = loadContent(path.resolve(__dirname, "../../content")).lessons.filter(lesson => dailyOpenings.has(lesson.slug));

it("gives each of the 195 lessons its own ungraded prediction and a boundary", () => {
  expect(lessons).toHaveLength(195);
  expect(new Set(lessons.map(l => l.pathway)).size).toBe(11);
  expect(new Set([...dailyOpenings.values()].map(item => item.question)).size).toBe(195);
  for (const lesson of lessons) {
    const tasks = lesson.exercises.filter(e => e.kind === "check" && !e.case_of).map(e => ({ slug: exerciseSlug(lesson.slug, e), concept: e.concept }));
    const steps = lessonSteps(lesson.sections, {}, tasks);
    const prediction = steps[0];
    if (prediction.kind !== "figure") throw Error(lesson.slug);
    expect(FigureSchema.parse(prediction.figure).kind).toBe("ask");
    expect(steps.at(-1)).toMatchObject({ kind: "card", reflect: dailyOpenings.get(lesson.slug)!.challenge, markdown: dailyOpenings.get(lesson.slug)!.solution });
    expect(steps.flatMap(s => s.kind === "task" ? [s.slug] : []).sort()).toEqual(tasks.map(t => t.slug).sort());
    expect(new Set(steps.map(pageOf)).size, lesson.slug).toBe(steps.length);
    let count = 0;
    for (const step of steps) {
      if (step.kind === "card" && step.pause) count = 0;
      if (step.kind === "task") expect(++count, lesson.slug).toBeLessThanOrEqual(practicePerSitting);
    }
  }
});

it("resumes at each pause, with earlier mistakes still due and every example available", () => {
  for (const lesson of lessons) {
    const tasks = lesson.exercises.filter(e => e.kind === "check" && !e.case_of).map(e => ({ slug: exerciseSlug(lesson.slug, e), concept: e.concept }));
    const steps = lessonSteps(lesson.sections, {}, tasks);
    const screens = steps.map(step => {
      const place = { page: pageOf(step), section: step.section };
      return step.kind === "task" ? { ...place, kind: "task" as const, question: { slug: step.slug }, spares: [] } : { ...place, kind: "card" as const };
    });
    const seen: string[] = [];
    expect(steps.filter(s => s.kind === "card" && s.deeper)).toHaveLength(lesson.sections.filter(s => s.levels).length);
    expect(steps.filter(s => s.kind === "figure").length).toBe(1 + lesson.sections.reduce((n, s) => n + (s.figures?.length ?? 0), 0));
    steps.forEach((step, i) => {
      if (step.kind === "task") seen.push(step.slug);
      if (step.kind === "card" && step.pause) {
        const flow = begin(screens, screens[i], seen.slice(0, 1), seen);
        expect(flow.at, lesson.slug).toBe(i);
        if (seen.length) expect(flow.stops.at(-1)?.why).toBe("again");
      }
    });
  }
});

it("keeps the core route independent of optional practice and gives every lesson a fresh case", () => {
  const core = coreRoute(lessons);
  expect(core).toHaveLength(150);
  const taught = new Set(core.flatMap(l => l.concepts));
  const extra = new Set(lessons.filter(l => !isCore(l)).flatMap(l => l.concepts));
  const concepts = loadContent(path.resolve(__dirname, "../../content")).concepts;
  expect(concepts.filter(c => taught.has(c.slug) && c.prereqs.some(p => extra.has(p) && !taught.has(p))).map(c => c.slug)).toEqual([]);
  const items = [...dailyOpenings.values()];
  expect(new Set(items.map(item => item.challenge)).size).toBe(195);
  for (const item of items) {
    expect(item.challenge).not.toEqual(item.question);
    expect(item.solution.trim()).toBeTruthy();
  }
});
