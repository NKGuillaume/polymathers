import fs from "node:fs";
import { expect, it } from "vitest";
import { parse } from "yaml";

const FEWEST_TO_JUDGE = 4;
const MOST_IN_ONE_PLACE = 0.7;
const files = fs.readdirSync("content/figures").filter((file) => file.endsWith(".yaml"));

const places = (node: unknown): number[] => {
  if (!node || typeof node !== "object") return [];
  const { kind, options } = node as { kind?: string; options?: { right?: boolean }[] };
  const at = kind === "ask" && options ? options.findIndex((option) => option.right) : -1;
  return [...(at >= 0 ? [at] : []), ...Object.values(node).flatMap(places)];
};

it.each(files)("%s does not keep its right answers in one place", (file) => {
  const found = places(parse(fs.readFileSync(`content/figures/${file}`, "utf8")));
  if (found.length < FEWEST_TO_JUDGE) return;
  const most = Math.max(...found.map((place) => found.filter((other) => other === place).length));
  expect(most / found.length).toBeLessThanOrEqual(MOST_IN_ONE_PLACE);
});
