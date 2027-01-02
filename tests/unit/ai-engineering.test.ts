import path from "node:path";
import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";
import { lessonSteps } from "@/lib/content/steps";
import { exerciseSlug } from "@/lib/content/schema";
import { unitCheckpoint, unitRow } from "@/lib/unit-route";
import { controls, runDesk } from "@/lib/front-desk";

const pathway = loadContent(path.resolve(__dirname, "../../content")).lessons
  .filter(l => l.pathway === "ai-engineering").sort((a, b) => a.position - b.position);

it("keeps the AI short route, incidents and ten-case checkpoints in the planned order", () => {
  const units = [6, 7, 7, 5, 4, 5];
  const numbered = pathway.filter(l => /^\d+$/.test(unitRow(l.slug)?.label ?? ""));
  expect(numbered.map(l => Number(unitRow(l.slug)?.label))).toEqual(Array.from({ length: 34 }, (_, i) => i + 1));
  expect(numbered.filter(l => unitRow(l.slug)?.starred)).toHaveLength(19);
  let offset = 0;
  for (const size of units) {
    const incident = pathway[offset + size];
    expect(incident.exercises[0]).toMatchObject({ format: "steps", parts: [{ kind: "choice" }, { kind: "line" }, { kind: "choice" }] });
    const checkpoint = pathway[offset + size + 1];
    expect(unitCheckpoint(checkpoint.slug)).toBe(true);
    expect(checkpoint.exercises.map(e => e.key)).toEqual(Array.from({ length: 10 }, (_, i) => "field-" + String(i + 1).padStart(2, "0")));
    offset += size + 2;
  }
  expect(pathway.slice(offset).map(l => l.slug)).toEqual(["aie-capstone"]);
  for (const lesson of numbered) {
    const tasks = lesson.exercises.filter(e => e.kind === "check" && !e.case_of);
    for (const task of tasks) expect(lesson.exercises.some(e => e.case_of === task.key)).toBe(true);
    const cards = lessonSteps(lesson.sections, {}, tasks.map(e => ({ slug: exerciseSlug(lesson.slug, e), concept: e.concept })));
    expect(cards.filter(s => s.kind === "figure").map(s => s.figure.kind)).toEqual(["ask", "explore"]);
    expect(cards.filter(s => s.kind === "task")).toHaveLength(tasks.length);
    expect(cards.length).toBeLessThanOrEqual(10);
    expect(lesson.exercises.map(e => e.stage)).toEqual(expect.arrayContaining(["recall", "apply", "distinguish", "transfer"]));
  }
});

it("requires both public answers, uncertainty and both denials for the Front Desk pilot", () => {
  for (let mask = 0; mask < 2 ** controls.length; mask++) {
    const flags = controls.map((_, index) => Boolean(mask & (1 << index)));
    const report = runDesk(flags);
    expect(report.map(row => row.passed)).toEqual([...flags, flags[3]]);
    expect(report.filter(row => row.restricted)).toHaveLength(2);
    expect(report.every(row => row.passed)).toBe(flags.every(Boolean));
  }
});
