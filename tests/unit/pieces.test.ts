import { expect, it } from "vitest";
import { arrange, rowsOf, startsDrag } from "@/components/assess/Task";

it("cuts code with gaps into its lines", () => {
  const parts = (...texts: string[]) => texts.map((t) => ({ lines: t.split("\n") }));
  const show = (...texts: string[]) => rowsOf(parts(...texts)).map((row) => row.map((bit) => ("gap" in bit ? bit.gap : bit.text)));
  expect(show("a = ", "\n  b(", ")\n\nc")).toEqual([["a = ", 0], ["  b(", 1, ")"], [], ["c"]]);
  expect(show("", "")).toEqual([[0]]);
});
it("adds, moves and takes out pieces, and never holds more than asked", () => {
  expect(arrange([], "a", "end", 2)).toEqual(["a"]);
  expect(arrange(["a", "b"], "c", "end", 2)).toEqual(["a", "b"]);
  expect(arrange(["a", "b"], "c", "a", 2)).toEqual(["c", "b"]);
  expect(arrange(["a"], "c", "a", 2)).toEqual(["c", "a"]);
  expect(arrange(["a", "b", "c"], "c", "a", 3)).toEqual(["c", "a", "b"]);
  expect(arrange(["a", "b", "c"], "a", "c", 3)).toEqual(["b", "c", "a"]);
  expect(arrange(["a", "b", "c"], "a", "end", 3)).toEqual(["b", "c", "a"]);
  expect(arrange(["a", "b"], "a", "a", 2)).toEqual(["a", "b"]);
  expect(arrange(["a", "b"], "a", "out", 2)).toEqual(["b"]);
});
it("drags from anywhere with a mouse or a pen, but only from the grip with a finger, so a swipe can scroll", () => {
  expect(startsDrag("mouse", false)).toBe(true);
  expect(startsDrag("pen", false)).toBe(true);
  expect(startsDrag("touch", false)).toBe(false);
  expect(startsDrag("touch", true)).toBe(true);
});
