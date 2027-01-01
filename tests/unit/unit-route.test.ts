import path from "node:path";
import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";
import { lessonSteps } from "@/lib/content/steps";
import { exerciseSlug } from "@/lib/content/schema";
import { nextItem, questionsLeft, type EngineInput } from "@/lib/assess/engine";
import { unitRow, unitCheckpoint } from "@/lib/unit-route";

const lessons = loadContent(path.resolve(__dirname, "../../content")).lessons;
for (const [pathway, count, stars] of [["data-structures-and-algorithms", 32, 19], ["system-design", 29, 12]] as const) {
  const rows = lessons.filter((lesson) => lesson.pathway === pathway);
  it(`${pathway} keeps the numbered route separate from investigations and the final project`, () => {
    const core = rows.filter((row) => /^\d+$/.test(unitRow(row.slug)?.label ?? ""));
    expect(core.map((row) => Number(unitRow(row.slug)?.label))).toEqual(Array.from({ length: count }, (_, i) => i + 1));
    expect(core.filter((row) => unitRow(row.slug)?.starred)).toHaveLength(stars);
    for (const row of core) {
      const tasks = row.exercises.filter((e) => e.kind === "check" && !e.case_of).map((e) => ({ slug: exerciseSlug(row.slug, e), concept: e.concept }));
      const pages = lessonSteps(row.sections, {}, tasks);
      expect(pages.length, row.slug).toBeGreaterThanOrEqual(10);
      expect(pages.length, row.slug).toBeLessThanOrEqual(14);
    }
    expect(rows.filter((row) => row.slug.includes("-incident-")).map((row) => row.exercises[0].format)).toEqual(Array(6).fill("steps"));
    expect(rows.at(-1)?.slug).toMatch(/-capstone$/);
  });
  it(`${pathway} presents each checkpoint problem once, including after misses or a reload`, () => {
    const checkpoints = rows.filter((row) => unitCheckpoint(row.slug));
    expect(checkpoints).toHaveLength(6);
    for (const row of checkpoints) {
      const bank = row.exercises.map((e) => ({ id: e.key, slug: exerciseSlug(row.slug, e), conceptId: e.concept, stage: "apply" as const, format: e.format, difficulty: 2 })).reverse();
      const input: EngineInput = { mode: "recall", targets: row.concepts, bank, answers: [], prior: {}, start: {}, weak: {}, prereqs: {}, lastSeen: {} };
      expect(questionsLeft(input)).toBe(10);
      for (let i = 0; i < 10; i++) {
        const itemId = nextItem(input)!.item.id;
        expect(itemId).toBe(row.exercises[i].key);
        input.answers.push({ itemId, score: i % 2 });
      }
      expect(nextItem(input)).toBeNull();
    }
  });
}
