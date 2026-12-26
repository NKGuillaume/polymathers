import { expect, it } from "vitest";
import { weakestLevel, type ConceptState } from "@/lib/pks/level";

const state = (mastery: number, evidence_count: number): ConceptState => ({ mastery, evidence_count, due: null });

it("a lesson is only as strong as its weakest idea", () => {
  expect(weakestLevel([state(0.9, 5), state(0.7, 2)])).toBe("Solid");
  expect(weakestLevel([state(0.9, 5), state(0.3, 2)])).toBe("Learning");
  expect(weakestLevel([state(0.9, 5), undefined])).toBe("New");
  expect(weakestLevel([])).toBe("New");
});
