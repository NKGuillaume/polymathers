import fs from "node:fs";
import { expect, it } from "vitest";
import { parse } from "yaml";

const FEWEST_TO_JUDGE = 4;
const MOST_IN_ONE_PLACE = 0.7;
const PILED_UP_BEFORE_THIS_TEST = [
  "data-structures-and-algorithms.yaml",
  "dsa-unit-3.yaml",
  "dsa-unit-4.yaml",
  "dsa-unit-6.yaml",
  "systems-unit-2.yaml",
  "systems-unit-3.yaml",
];
const files = fs.readdirSync("content/figures").filter((file) => file.endsWith(".yaml"));

const places = (node: unknown): number[] => {
  if (!node || typeof node !== "object") return [];
  const { kind, options } = node as { kind?: string; options?: { right?: boolean }[] };
  const at = kind === "ask" && options ? options.findIndex((option) => option.right) : -1;
  return [...(at >= 0 ? [at] : []), ...Object.values(node).flatMap(places)];
};

it("no new figure file keeps its right answers in one place, so remove an old one from the list when it is mixed", () => {
  const piledUp = files.filter((file) => {
    const found = places(parse(fs.readFileSync(`content/figures/${file}`, "utf8")));
    if (found.length < FEWEST_TO_JUDGE) return false;
    const most = Math.max(...found.map((place) => found.filter((other) => other === place).length));
    return most / found.length > MOST_IN_ONE_PLACE;
  });
  expect(piledUp.sort()).toEqual(PILED_UP_BEFORE_THIS_TEST);
});
