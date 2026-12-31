import { expect, it } from "vitest";
import { unfinished } from "@/lib/assess/unfinished";

it("offers to finish a review or a checkpoint, but not the checkpoint of a lesson that was taken away", () => {
  const review = { lesson_id: null, lesson: null, finished_at: null };
  const checkpoint = { lesson_id: "a", lesson: { slug: "sums" }, finished_at: null };
  const takenAway = { lesson_id: "b", lesson: null, finished_at: null };
  expect(unfinished([takenAway])).toBeUndefined();
  expect(unfinished([{ ...review, finished_at: "2026-12-29" }, takenAway, checkpoint])).toBe(checkpoint);
  expect(unfinished([takenAway, review])).toBe(review);
});
