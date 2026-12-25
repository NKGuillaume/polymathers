import path from "node:path";
import { expect, test } from "vitest";
import { loadContent } from "@/lib/content/load";
import { PARTS, partsOf } from "@/lib/parts";

const LONGEST_PATHWAY_WITHOUT_PARTS = 15;
const tree = loadContent(path.resolve(__dirname, "../../content"));
const lessonsOf = (pathway: string) => tree.lessons.filter((l) => l.pathway === pathway);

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

test.each(Object.keys(PARTS))("the real lessons of %s get every part and none is lost", (pathway) => {
  const real = lessonsOf(pathway);
  const parts = partsOf(pathway, real);
  expect(parts?.map((p) => p.title)).toEqual(PARTS[pathway].map(([, title]) => title));
  expect(parts!.flatMap((p) => p.lessons)).toEqual(real);
});

test("every long pathway has parts", () => {
  const without = tree.pathways.map((p) => p.slug).filter((slug) => lessonsOf(slug).length > LONGEST_PATHWAY_WITHOUT_PARTS && !PARTS[slug]);
  expect(without).toEqual([]);
});
