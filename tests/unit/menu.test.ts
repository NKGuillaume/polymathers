import { expect, it } from "vitest";
import { currentMark, MENU } from "@/components/nav/screens";

const marksAt = (pathname: string) => Object.fromEntries(MENU.flatMap((item) => (currentMark(pathname, item) ? [[item.label, currentMark(pathname, item)]] : [])));

it("marks one item on every screen of the app, so a learner always sees where they are", () => {
  expect(marksAt("/today")).toEqual({ Today: "page" });
  expect(marksAt("/pathways/linear-algebra")).toEqual({ Pathways: "page" });
  expect(marksAt("/you")).toEqual({ You: "page" });
  for (const held of ["/practice", "/assessments", "/library"]) expect(marksAt(held), held).toEqual({ You: "true" });
  expect(marksAt("/youth")).toEqual({});
});
