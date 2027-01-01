import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const assigned = (line: string) => /^\s*(\w+)\s*[-+*/]?=(?!=)/.exec(line)?.[1];
const prints = (line: string) => /^\s*print\(/.test(line);

const misplaced = (lines: string[], wrong: number, fix: string) => {
  const name = assigned(fix);
  if (!name) return false;
  if (prints(lines[wrong])) return true;
  const marked = assigned(lines[wrong]);
  return !!marked && marked !== name && lines.some((line) => assigned(line) === name);
};

it("sees a fix that belongs to the line before the marked one", () => {
  const lines = ["t = up / 10", "x = sideways * t", "print(x)"];
  expect(misplaced(lines, 0, "t = 2 * up / 10")).toBe(false);
  expect(misplaced(lines, 1, "t = 2 * up / 10")).toBe(true);
  expect(misplaced(lines, 2, "x = 2 * t")).toBe(true);
});

it("every code repair marks the line that its fix replaces", () => {
  const off = loadContent("content").lessons.flatMap((lesson) =>
    lesson.exercises.flatMap((task) => (task.format === "fix" && task.code && misplaced(task.lines, task.wrong, task.fix) ? [`${lesson.slug}: ${task.key}`] : [])),
  );
  expect(off).toEqual([]);
});
