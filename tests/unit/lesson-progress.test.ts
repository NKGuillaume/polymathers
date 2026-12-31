import { expect, it } from "vitest";
import { shownLocator } from "@/lib/content/locator";
import { answered, begin, type Flow } from "@/lib/lesson-flow";
import { lessonProgress, progressInWords } from "@/lib/lesson-progress";
import { flowScreens } from "./flow-screens";

const screens = [...flowScreens("cctt", "a"), ...flowScreens("ctt", "b")];
const progress = (flow: Flow) => lessonProgress(flow, screens.length);
const words = (flow: Flow) => progressInWords(progress(flow));
const go = (flow: Flow, ...answers: (boolean | null)[]) =>
  answers.reduce((f, right) => ({ ...(right === null ? f : answered(f, screens, right)), at: f.at + 1 }), flow);

it("counts pages, and never goes back or grows, whatever the answers are", () => {
  const ANSWER_PATTERNS = 4096;
  const ANSWERS_IN_PATTERN = 12;
  for (let pattern = 0; pattern < ANSWER_PATTERNS; pattern++) {
    let flow = begin(screens);
    let before = progress(flow);
    const see = () => {
      const now = progress(flow);
      expect(now.pages).toBe(screens.length);
      expect(now.finished).toBeGreaterThanOrEqual(before.finished);
      if (before.page === null) {
        expect(now.page).toBeNull();
        expect(now.missedLeft).toBeLessThanOrEqual(before.missedLeft);
      }
      before = now;
    };
    for (let answer = 0; flow.at < flow.stops.length; ) {
      if (flow.stops[flow.at].why !== "read") {
        flow = answered(flow, screens, answer >= ANSWERS_IN_PATTERN || !!((pattern >> answer) & 1));
        answer++;
        see();
      }
      flow = { ...flow, at: flow.at + 1 };
      see();
    }
    expect(before).toEqual({ page: null, pages: screens.length, finished: screens.length, missedLeft: 0 });
  }
});
it("says which page it is, then how many missed questions are left, then the recap", () => {
  const start = begin(screens);
  expect(words(start)).toBe("Page 1 of 7");
  const missedTwo = go(start, null, null, false, true, null, false, true);
  expect(words(missedTwo)).toBe("2 missed questions left");
  expect(words(go(missedTwo, false))).toBe("2 missed questions left");
  expect(words(go(missedTwo, true))).toBe("1 missed question left");
  expect(words(go(missedTwo, true, true))).toBe("Recap");
});
it("a page with a missed question fills the bar only once the question is right", () => {
  const missed = go(begin(screens), null, null, false, true);
  expect(progress(missed).finished).toBe(3);
  expect(progress(go(missed, null, true, true)).finished).toBe(6);
  expect(progress(go(missed, null, true, true, true)).finished).toBe(7);
});
it("a lesson picked up later counts from the same page", () => {
  const back = begin(screens, { section: "b", page: "b/0" }, ["a2"], ["a2", "a3"]);
  expect(progress(back)).toEqual({ page: 5, pages: 7, finished: 3, missedLeft: 1 });
});
it("hides our own idea numbers and keeps a book's chapter", () => {
  expect(["Idea 1", "Idea 12", "Ch 2 §2.1", "Sources", "Full text"].map(shownLocator)).toEqual([null, null, "Ch 2 §2.1", "Sources", "Full text"]);
});
