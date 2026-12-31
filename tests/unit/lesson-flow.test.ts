import { expect, it } from "vitest";
import { answered, begin, type Flow } from "@/lib/lesson-flow";
import { flowScreens } from "./flow-screens";

const lesson = flowScreens("ctct", "a", ["easy", "medium"]).concat(flowScreens("ct", "b"));
const show = (f: Flow) => f.stops.slice(f.at).map((s) => `${s.why}:${s.question ?? s.screen}`).join(" ");
const idea = (section: string) => ({ section, page: null });
const page = (page: string) => ({ section: "b", page });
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
  expect(show(go(begin(lesson, idea("b"), [], ["a1", "a3"]), true, false))).toBe("again:b1");
});
it("an unfinished lesson goes on at the idea it had reached", () => {
  expect(show(begin(lesson, idea("b"), [], ["a1", "a3"]))).toBe("read:4 task:b1");
  expect(begin(lesson, idea("gone")).at).toBe(0);
});
it("an unfinished lesson still asks what was missed before the idea it had reached", () => {
  expect(show(begin(lesson, idea("b"), ["a1", "a3"], ["a1", "a3"]))).toBe("read:4 task:b1 again:easy again:medium");
  expect(show(begin(lesson, idea("b"), ["b1", "removed"], ["a1", "a3"]))).toBe("read:4 task:b1");
  expect(show(begin(lesson, undefined, ["a1"]))).toBe(show(begin(lesson)));
});
it("an unfinished idea goes on after its last answered task, and the rest of the lesson stays", () => {
  expect(show(begin(lesson, idea("a"), [], ["a1"]))).toBe("read:2 task:a3 read:4 task:b1");
  expect(show(begin(lesson, idea("b"), [], ["a1", "a3", "b1"]))).toBe("");
});
it("a second visit starts with the question seen longest ago", () => {
  const one = flowScreens("t", "a", ["other"]);
  expect(show(begin(one, idea("a"), ["a0"], ["a0", "other"]))).toBe("again:a0");
  expect(show(begin(one, idea("a"), ["a0"], ["other", "a0"]))).toBe("again:other");
});

const pages = flowScreens("ccctcct", "a").concat(flowScreens("cct", "b"), flowScreens("c", "c"));
const firstPage = (saved: Parameters<typeof begin>[1], answers: string[], owed: string[] = []) => begin(pages, saved, owed, answers).at;
it("a learner comes back to the page they were on", () => {
  expect(firstPage(page("a/2"), [])).toBe(2);
  expect(firstPage(page("a/1"), [])).toBe(1);
  expect(firstPage(page("a/3"), [])).toBe(3);
  expect(firstPage(page("a/5"), ["a3"])).toBe(5);
  expect(firstPage(page("b/1"), ["a3", "a6"])).toBe(8);
  expect(firstPage(page("c/0"), ["a3", "a6", "b2"])).toBe(10);
});
it("a learner who answered and left before pressing Continue goes on with the next page", () => {
  expect(firstPage(page("a/3"), ["a3"])).toBe(4);
});
it("a page saved by an older tab never asks an answered task again", () => {
  expect(firstPage(page("a/0"), ["a3", "a6"])).toBe(7);
});
it("a saved page never jumps over a task that was not answered yet", () => {
  expect(firstPage(page("b/1"), ["a3"])).toBe(4);
  expect(firstPage(page("end"), ["a3"])).toBe(4);
  expect(firstPage(page("end"), [])).toBe(0);
});
it("a page that was rewritten since the visit opens at the start of its idea, or after the last answer in it", () => {
  expect(firstPage(page("b/old"), ["a3", "a6"])).toBe(7);
  expect(firstPage(page("a/old"), ["a3"])).toBe(4);
  expect(firstPage(page("gone/old"), ["a3"])).toBe(4);
  expect(firstPage({ section: "b", page: "a/old" }, [])).toBe(0);
  expect(firstPage(page(""), [])).toBe(0);
});
it("a learner who left among the missed questions, or at the recap, comes back there", () => {
  const answers = ["a3", "a6", "b2"];
  const missed = begin(pages, page("end"), ["a6"], answers);
  expect(missed.stops.slice(missed.at)).toEqual([{ screen: 6, why: "again", question: "a6" }]);
  expect(firstPage(page("end"), answers)).toBe(pages.length);
});
it("wherever a learner stops, coming back shows the same page and leaves the same tasks to do", () => {
  const LESSON_STEPS = 24;
  const ANSWER_PATTERNS = 256;
  const TASKS_IN_PATTERN = 8;
  for (let pattern = 0; pattern < ANSWER_PATTERNS; pattern++) {
    let flow = begin(pages);
    const answers: string[] = [];
    let owed: string[] = [];
    for (let step = 0, asked = 0; step < LESSON_STEPS && flow.at < flow.stops.length; step++) {
      const stop = flow.stops[flow.at];
      const screen = pages[stop.screen];
      const back = begin(pages, { section: screen.section, page: stop.why === "again" ? "end" : screen.page }, owed, answers);
      const left = (f: Flow) => f.stops.slice(f.at).map((s) => `${s.why}:${s.screen}`);
      expect(left(back)).toEqual(left(flow));
      if (screen.kind === "task") {
        const isRight = asked >= TASKS_IN_PATTERN || !!((pattern >> asked) & 1);
        asked++;
        answers.push(stop.question!);
        const others = owed.filter((slug) => slug !== screen.question.slug);
        owed = isRight ? others : [...others, screen.question.slug];
        flow = answered(flow, pages, isRight);
      }
      flow = { ...flow, at: flow.at + 1 };
    }
  }
});
