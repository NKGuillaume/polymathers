import { describe, it, expect } from "vitest";
import { nextMastery } from "@/lib/pks/mastery";

describe("nextMastery", () => {
  it("first evidence jumps to score", () => expect(nextMastery(0, 1, 0)).toBe(1));
  it("caps the divisor at 5", () => expect(nextMastery(0.5, 1, 9)).toBeCloseTo(0.6));
  it("moves down", () => expect(nextMastery(0.2, 0, 1)).toBeCloseTo(0.1));
  it("clamps to 0..1", () => {
    expect(nextMastery(0.5, 3, 0)).toBe(1);
    expect(nextMastery(0.5, -3, 0)).toBe(0);
  });
});
