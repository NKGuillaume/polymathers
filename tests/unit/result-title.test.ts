import { expect, it } from "vitest";
import { resultTitle } from "@/lib/assess/result-title";

const allShown = { ideasToPractise: 0, nextLessonNeedsThem: false, isPathwayFinished: false };

it("says complete only when every idea was shown", () => {
  expect(resultTitle(allShown)).toBe("Lesson complete");
  expect(resultTitle({ ...allShown, isPathwayFinished: true })).toBe("Pathway complete");
});
it("counts the ideas that still need practice, on the last lesson too", () => {
  expect(resultTitle({ ...allShown, ideasToPractise: 1 })).toBe("Lesson done, 1 idea to practise");
  expect(resultTitle({ ...allShown, ideasToPractise: 3 })).toBe("Lesson done, 3 ideas to practise");
  expect(resultTitle({ ...allShown, ideasToPractise: 2, isPathwayFinished: true })).toBe("Pathway done, 2 ideas to practise");
});
it("asks for practice first when the next lesson builds on a missed idea", () => {
  expect(resultTitle({ ...allShown, ideasToPractise: 1, nextLessonNeedsThem: true })).toBe("Practise a little first");
});
