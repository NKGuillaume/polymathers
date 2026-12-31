import { expect, it } from "vitest";
import { answered, begin, type Flow } from "@/lib/lesson-flow";
import { flowScreens } from "./flow-screens";

const lesson = flowScreens("ctct", "a", ["easy", "medium"]).concat(flowScreens("ct", "b"));
const show = (f: Flow) => f.stops.slice(f.at).map((s) => `${s.why}:${s.question ?? s.screen}`).join(" ");
const go = (f: Flow, ...right: boolean[]) => right.reduce((g, r) => ({ ...answered(g, lesson, r), at: g.at + 1 }), f);

it("keeps the order of the lesson, which opens with an explanation", () => {
  expect(show(begin(lesson))).toBe("read:0 task:a1 read:2 task:a3 read:4 task:b1");
});
it("a missed task returns at the end as a question that was not asked yet", () => {
  expect(show(go(begin(lesson), true, false))).toBe("read:2 task:a3 read:4 task:b1 again:easy");
});
it("two misses on one idea never line up the same spare", () => {
  expect(show(go(begin(lesson), true, false, true, false))).toBe("read:4 task:b1 again:easy again:medium");
});
it("goes on until it is right, and asks the question seen longest ago once the spares run out", () => {
  let f = go(begin(lesson), true, false, true, true, true, true);
  const asked: string[] = [];
  for (let miss = 0; miss < 7; miss++) {
    asked.push(f.stops[f.at].question!);
    f = go(f, false);
  }
  expect(asked).toEqual(["easy", "medium", "a1", "easy", "medium", "a1", "easy"]);
  expect(show(go(f, true))).toBe("");
});
it("a missed task without spares comes back itself", () => {
  expect(show(go(begin(lesson, "b"), true, false))).toBe("again:b1");
});
it("an unfinished lesson goes on at the idea it had reached", () => {
  expect(show(begin(lesson, "b"))).toBe("read:4 task:b1");
  expect(begin(lesson, "gone").at).toBe(0);
});
it("an unfinished lesson still asks what was missed before the idea it had reached", () => {
  expect(show(begin(lesson, "b", ["a1", "a3"]))).toBe("read:4 task:b1 again:easy again:medium");
  expect(show(begin(lesson, "b", ["b1", "removed"]))).toBe("read:4 task:b1");
  expect(show(begin(lesson, undefined, ["a1"]))).toBe(show(begin(lesson)));
});
it("an unfinished idea goes on after its last answered task, and the rest of the lesson stays", () => {
  expect(show(begin(lesson, "a", [], ["a1"]))).toBe("read:2 task:a3 read:4 task:b1");
  expect(show(begin(lesson, "b", [], ["a1", "a3", "b1"]))).toBe("");
});
it("a second visit starts with the question seen longest ago", () => {
  const one = flowScreens("t", "a", ["other"]);
  expect(show(begin(one, "a", ["a0"], ["a0", "other"]))).toBe("again:a0");
  expect(show(begin(one, "a", ["a0"], ["other", "a0"]))).toBe("again:other");
});
