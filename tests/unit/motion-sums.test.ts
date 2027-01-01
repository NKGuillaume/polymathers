import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Motion } from "@/components/lesson/Motion";

const sumsOf = (points: number[]) =>
  renderToStaticMarkup(createElement(Motion, { motion: { of: "velocity", y: [-8, 8], points, tasks: [{ t: "Go.", goal: { isPlayed: true }, done: "Yes." }], hints: ["Play."] }, caption: "Drag.", alt: "A graph" })).replaceAll("\u00a0", " ");

test.each([
  [[0, 3, 6, 6], "6 m/s ÷ 3 s = 2 m/s²"],
  [[0, 1, 2, 3, 3], "3 m/s ÷ 4 s = 0.75 m/s²"],
  [[0, 1, 0, 1], "1 m/s ÷ 3 s ≈ 0.33 m/s²"],
])("the average of %j says whether it is rounded", (points, sum) => {
  expect(sumsOf(points)).toContain(sum);
});
