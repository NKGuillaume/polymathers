import { expect, it } from "vitest";
import { answered, begin, readAnyway, type Flow } from "@/lib/lesson-flow";

const S = (kinds: string, section: string) => [...kinds].map((k) => ({ kind: k === "c" ? ("card" as const) : ("task" as const), section }));
const screens = [...S("cctt", "a"), ...S("ctt", "b")];
const show = (f: Flow) => f.stops.slice(f.at).map((s) => `${s.why}${s.screen}`).join(" ");
const go = (f: Flow, ...right: boolean[]) => right.reduce((g, r) => { const h = answered(g, screens, r); return { ...h, at: h.at + 1 }; }, f);

it("opens each idea with a task", () => {
  expect(show(begin(screens))).toBe("try2 read0 read1 task3 try5 read4 task6");
});
it("a right guess skips the explanation", () => {
  expect(show(go(begin(screens), true))).toBe("task3 try5 read4 task6");
  expect(show(go(begin(screens), true, true, true, true))).toBe("");
});
it("a wrong guess leads to the explanation, then to the same task", () => {
  expect(show(go(begin(screens), false))).toBe("read0 read1 again2 task3 try5 read4 task6");
});
it("a skipped explanation comes back when the next task goes wrong", () => {
  expect(show(go(begin(screens), true, false))).toBe("read0 read1 again3 try5 read4 task6");
});
it("the learner can read a skipped explanation anyway", () => {
  expect(show(readAnyway(answered(begin(screens), screens, true), screens))).toBe("try2 read0 read1 task3 try5 read4 task6");
});
it("a missed task returns at the end, three turns at most", () => {
  let f = go(begin(screens), false, true, true, false);
  expect(show(f)).toBe("task3 try5 read4 task6 again2");
  f = go(f, true, true, true, false);
  expect(show(f)).toBe("");
});
it("an unfinished lesson goes on at the idea it had reached", () => {
  expect(show(begin(screens, "b"))).toBe("try5 read4 task6");
  expect(begin(screens, "gone").at).toBe(0);
});
it("an idea with one task or none is read first", () => {
  expect(show(begin([...S("ct", "a"), ...S("c", "b")]))).toBe("read0 task1 read2");
});
