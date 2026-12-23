import { expect, it } from "vitest";
import { explanationLevel } from "@/lib/pks/level";

it("opens at the standard text, drops to the simple one only after repeated trouble, and rises with mastery", () => {
  const s = (mastery: number, evidence_count: number) => ({ mastery, evidence_count, due: null });
  expect(explanationLevel(undefined)).toBe("intermediate");
  expect(explanationLevel(s(0.1, 1))).toBe("intermediate"); // one bad answer is not a pattern
  expect(explanationLevel(s(0.2, 3))).toBe("beginner");
  expect(explanationLevel(s(0.7, 3))).toBe("intermediate");
  expect(explanationLevel(s(0.9, 3))).toBe("advanced");
});
