import { expect, it } from "vitest";
import { answered, begin, type Flow } from "@/lib/lesson-flow";

const S = (kinds: string, section: string) => [...kinds].map((k) => ({ kind: k === "c" ? ("card" as const) : ("task" as const), section }));
const screens = [...S("ctct", "a"), ...S("ct", "b")];
const show = (f: Flow) => f.stops.slice(f.at).map((s) => `${s.why}${s.screen}`).join(" ");
const go = (f: Flow, ...right: boolean[]) => right.reduce((g, r) => ({ ...answered(g, r), at: g.at + 1 }), f);

it("keeps the order of the lesson, which opens with an explanation", () => {
  expect(show(begin(screens))).toBe("read0 task1 read2 task3 read4 task5");
});
it("a missed task returns at the end, three turns at most", () => {
  let f = go(begin(screens), true, false);
  expect(show(f)).toBe("read2 task3 read4 task5 again1");
  f = go(f, true, true, true, true, false);
  expect(show(f)).toBe("again1");
  expect(show(go(f, false))).toBe("");
});
it("an unfinished lesson goes on at the idea it had reached", () => {
  expect(show(begin(screens, "b"))).toBe("read4 task5");
  expect(begin(screens, "gone").at).toBe(0);
});
