import { expect, it } from "vitest";
import { startRungs, weakSettings, type Past } from "@/lib/assess/level";
import { linksOf } from "@/lib/assess/session";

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
it("links run both ways on the concept map: what uses an idea, then what it needs", () => {
  expect(linksOf(["b", "z"], { b: ["a"], c: ["b", "a"], d: ["c"] })).toEqual({ b: ["c", "a"], z: [] });
});
it("an idea with no links, or one missing from the map, gets an empty list instead of an error", () => {
  expect(linksOf(["alone", "removed"], { alone: [], other: ["base"] })).toEqual({ alone: [], removed: [] });
});
it("an idea linked in both directions is listed once", () => {
  expect(linksOf(["b"], { a: ["b"], b: ["a"] })).toEqual({ b: ["a"] });
});
