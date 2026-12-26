import { expect, it } from "vitest";
import { startRungs, weakSettings, type Past } from "@/lib/assess/level";

const at = (stage: Past["stage"], score: number, meeting = "m1", conceptId = "a", setting: string | null = null, helped = false): Past => ({ conceptId, stage, score, meeting, setting, helped });
const next = (...past: Past[]) => startRungs(past, 0.7).a;

it("a pass raises the next question by one step, up to the top", () => {
  expect(next(at("recall", 1))).toBe(2);
  expect(next(at("apply", 0.8))).toBe(3);
  expect(next(at("connect", 1))).toBe(5);
});
it("a miss keeps the level, and two misses in one meeting lower it", () => {
  expect(next(at("apply", 0.6))).toBe(2);
  expect(next(at("apply", 0), at("apply", 0.2))).toBe(1);
  expect(next(at("apply", 0, "m1"), at("apply", 0.2, "m2"))).toBe(2);
  expect(next(at("recall", 0), at("recall", 0))).toBe(1);
});
it("a missed test-out starts the checkpoint from memory, and a passed one counts like any pass", () => {
  expect(next({ ...at("transfer", 0), testOut: true })).toBe(1);
  expect(next({ ...at("distinguish", 1), testOut: true }, { ...at("transfer", 0), testOut: true })).toBe(1);
  expect(next({ ...at("transfer", 1), testOut: true })).toBe(5);
});
it("a pass with help keeps the level", () => {
  expect(next(at("apply", 1, "m1", "a", null, true))).toBe(2);
});
it("only the last meeting decides, and concepts do not mix", () => {
  expect(startRungs([at("transfer", 1), at("recall", 0, "m2"), at("recall", 1, "m3", "b")], 0.7)).toEqual({ a: 1, b: 2 });
});
it("a setting is weak until its last answer passes", () => {
  const seen = [at("apply", 1, "m1", "a", "review"), at("apply", 0, "m1", "a", "design"), at("apply", 0, "m1", "b", "review"), at("apply", 1, "m2", "b", "review")];
  expect(weakSettings(seen, 0.7)).toEqual({ a: "design" });
});
