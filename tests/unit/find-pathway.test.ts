import { expect, test } from "vitest";
import { find, type PathwayRow } from "@/lib/find-pathway";
import { starts } from "@/lib/starts";

const row = (slug: string, title: string, subject: string, lessons: string[]): PathwayRow => ({ slug, title, subject, lessons, done: 0, enrolled: false });
const rows = [
  row("web", "How the Web Works", "Computer Science", ["Finding a site"]),
  row("prog", "How Programs Work", "Computer Science", ["Recursion, one call at a time"]),
  row("republic", "The Republic", "Philosophy", ["Why be just?"]),
];
const slugs = (text: string) => find(rows, text)?.map((f) => f.row.slug);

test("find: titles first, then subjects, then lessons, by the start of a word", () => {
  expect(find(rows, "  ")).toBeNull();
  expect(slugs("comp")).toEqual(["web", "prog"]);
  expect(find(rows, "recur")).toMatchObject([{ row: { slug: "prog" }, lesson: "Recursion, one call at a time" }]);
  expect(slugs("RÉPUBLIC")).toEqual(["republic"]);
  expect(slugs("ublic")).toEqual([]);
  expect(slugs("programs recursion")).toEqual(["prog"]);
});

test("starts: the known first pathways in order, else the first few", () => {
  expect(starts([{ slug: "how-ai-works" }, { slug: "x" }, { slug: "programming-foundations" }]).map((s) => s.slug)).toEqual(["programming-foundations", "how-ai-works"]);
  expect(starts([{ slug: "a" }, { slug: "b" }, { slug: "c" }, { slug: "d" }])).toHaveLength(3);
});
