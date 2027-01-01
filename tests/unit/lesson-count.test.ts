import { expect, it } from "vitest";
import { lessonCount } from "@/lib/lesson-count";

it("says one lesson, and any other number of lessons", () => {
  expect([0, 1, 2].map(lessonCount)).toEqual(["0 lessons", "1 lesson", "2 lessons"]);
});
