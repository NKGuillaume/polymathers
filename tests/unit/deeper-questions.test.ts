import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const tree = loadContent(path.resolve(__dirname, "../../content"));

describe("mathematics and physics", () => {
  it.each(["distinguish", "transfer"])("have a %s question for every idea, so that reviews can get harder", (stage) => {
    const lessons = tree.lessons.filter((l) => l.subject === "mathematics" || l.subject === "physics");
    const asked = new Set(lessons.flatMap((l) => l.exercises.filter((e) => e.stage === stage).map((e) => e.concept)));
    expect(lessons.length).toBeGreaterThan(0);
    expect([...new Set(lessons.flatMap((l) => l.concepts))].filter((c) => !asked.has(c))).toEqual([]);
  });
});
