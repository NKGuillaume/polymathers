import { expect, test } from "vitest";
import { PARTS, partsOf } from "@/lib/parts";

const firsts = PARTS["data-intensive-applications"].map(([slug]) => ({ slug }));
const lessons = firsts.flatMap((l) => [l, { slug: `${l.slug}-2` }]);

test("a pathway with every part's first lesson, in order, is grouped and loses no lesson", () => {
  const parts = partsOf("data-intensive-applications", lessons)!;
  expect(parts.map((p) => p.lessons.length)).toEqual([2, 2, 2, 2, 2, 2, 2]);
  expect(parts.flatMap((p) => p.lessons)).toEqual(lessons);
});

test("a missing or misplaced first lesson, or an unknown pathway, leaves the plain list", () => {
  expect(partsOf("data-intensive-applications", lessons.slice(2))).toBeNull();
  expect(partsOf("data-intensive-applications", lessons.filter((l) => l.slug !== "all-or-nothing"))).toBeNull();
  expect(partsOf("data-intensive-applications", lessons.toReversed())).toBeNull();
  expect(partsOf("algebra", lessons)).toBeNull();
});
