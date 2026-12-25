import { describe, expect, it } from "vitest";
import type { Stage } from "@/lib/content/schema";
import { chooseCard } from "@/lib/practice-card";

const question = (id: string, stage: Stage | null = "apply") => ({ id, concept_id: id[0], stage });
const pool = [question("a1", "recall"), question("a2", "transfer"), question("a3", null), question("b1", "recall"), question("b2", "distinguish"), question("p1", "apply"), question("p2", "transfer"), question("z1")];
const card = (options: Partial<Parameters<typeof chooseCard>[1]> = {}, from = pool) =>
  chooseCard(from, { lessonConcepts: ["a", "b"], missedConcepts: [], relatedConcepts: ["p"], lastSeen: {}, ...options }).map(({ id, reason }) => `${id} ${reason}`);

describe("the practice card after a checkpoint", () => {
  it("puts a missed idea first, then the hardest questions of the lesson, then one earlier related idea", () => {
    expect(card({ missedConcepts: ["b"] })).toEqual(["b2 missed", "a2 lesson", "b1 missed", "p2 earlier"]);
  });
  it("asks a missed idea with a question not seen yet, and the one seen longest ago when all were seen", () => {
    expect(card({ missedConcepts: ["b"], lastSeen: { b2: 5 } })[0]).toBe("b1 missed");
    expect(card({ missedConcepts: ["b"], lastSeen: { b1: 9, b2: 5 } })[0]).toBe("b2 missed");
  });
  it("makes a sensible card when nothing or everything was missed", () => {
    expect(card()).toEqual(["a2 lesson", "b2 lesson", "a1 lesson", "p2 earlier"]);
    expect(card({ missedConcepts: ["a", "b"] })).toEqual(["a2 missed", "b2 missed", "a1 missed", "p2 earlier"]);
  });
  it("shows three questions when no earlier idea is related, and never one twice", () => {
    expect(card({ relatedConcepts: [] })).toHaveLength(3);
    expect(card({}, [question("a1")])).toEqual(["a1 lesson"]);
    expect(card({}, [])).toEqual([]);
  });
});
