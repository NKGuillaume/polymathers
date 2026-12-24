import { expect, it } from "vitest";
import { around, termCards, termsIn, type Idea } from "@/lib/ideas";

const idea = (id: string, pathway: string, position: number): Idea => ({ id, slug: id, name: id, definition: "d", lesson: { slug: `l-${id}`, title: id, position, pathway } });

it("finds each linked idea once, in every level of the text", () => {
  const s = { key: "k", title: "t", locator: "l" };
  expect(termsIn([{ ...s, markdown: "[a](concept:one) [b](concept:one)", levels: { advanced: "[c](concept:two)" } }, { ...s, markdown: "[d](https://x.org)" }])).toEqual(["one", "two"]);
});
it("shows at most three neighbours on a side, the nearest in this pathway first", () => {
  const ideas = [idea("far", "q", 1), idea("p1", "p", 1), idea("p2", "p", 2), idea("p3", "p", 3), idea("own", "p", 4), { ...idea("draft", "p", 9), lesson: null }];
  const map = around([{ id: "own", needs: ["far", "p1", "p2", "p3", "draft"], leads: ["own", "far"] }], ideas, "p");
  expect(map.needs.map((i) => i.id)).toEqual(["p3", "p2", "p1"]);
  expect(map.leads.map((i) => i.id)).toEqual(["far"]);
  expect(around([{ id: "own", needs: [], leads: [] }], ideas, "p")).toEqual({ needs: [], leads: [] });
});
it("a term taught on this page has no link", () => {
  expect(termCards([idea("a", "p", 1)], "l-a").a).not.toHaveProperty("href");
  expect(termCards([idea("a", "p", 1)], "other").a).toMatchObject({ href: "/lesson/l-a", lesson: "a" });
});
