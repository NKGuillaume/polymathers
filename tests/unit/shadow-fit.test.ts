import path from "node:path";
import { describe, expect, it } from "vitest";
import { FitPartsSchema, fitProblems, type FitBoard } from "@/lib/content/fit";
import { loadContent } from "@/lib/content/load";
import { ShadowPartsSchema, shadowProblems, type ShadowBoard } from "@/lib/content/shadow";
import type { Point } from "@/lib/plane";
import { bestLine, playFit, readFit, startFit, type FitAct } from "@/lib/fit";
import { playShadow, readShadow, startShadow, type ShadowAct } from "@/lib/shadow";
import { solveFit, solveShadow } from "./solve-shadow-fit";

const figures = loadContent(path.resolve(__dirname, "../../content")).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).map((figure) => ({ name: `${lesson.slug}: ${figure.caption}`, figure }))));
const range = { x: [-1, 8], y: [-1, 8] };
const shadow = (extra: object) => ShadowPartsSchema.parse({ ...range, dots: [{ at: [5, 1] }], line: [1, 1], drag: ["foot"], shows: ["square"], tasks: [{ t: "t", goal: { foot: [3, 3] }, done: "d" }], hints: ["h"], ...extra });
const fit = (extra: object) => FitPartsSchema.parse({ ...range, names: ["across", "up"], dots: [{ at: [0, 2] }, { at: [2, 1] }, { at: [4, 2] }, { at: [6, 5] }], line: { from: [0, 0], to: [6, 0] }, drag: ["from", "to"], shows: ["total"], tasks: [{ t: "t", goal: { totalAtMost: 4 }, done: "d" }], hints: ["h"], ...extra });

it("every shadow and every fit in the real lessons can be finished, and no goal is met before the learner starts", () => {
  const stuck = figures.filter(({ figure }) => {
    if (figure.kind === "shadow") {
      const stayed = playShadow(figure, startShadow(figure), { do: "drop" });
      return !solveShadow(figure as ShadowBoard) || stayed.tasksDone > 0;
    }
    if (figure.kind !== "fit") return false;
    const stayed = playFit(figure, startFit(figure), { do: "drop" });
    return !solveFit(figure as FitBoard) || stayed.tasksDone > 0;
  });
  expect(stuck.map((one) => one.name)).toEqual([]);
});

describe("a shadow", () => {
  const playAll = (board: ShadowBoard, acts: ShadowAct[]) => acts.reduce((state, act) => playShadow(board, state, act), startShadow(board));

  it("moves by hand in whole steps along the line, and stops at the edge of the picture", () => {
    const board = shadow({ line: [2, 1] });
    expect(readShadow(board, playAll(board, [{ do: "step", toward: [1, 0] }])).feet).toEqual([[2, 1]]);
    expect(readShadow(board, playAll(board, [{ do: "drag", part: "foot", to: [6, 3] }])).feet).toEqual([[6, 3]]);
    expect(readShadow(board, playAll(board, Array.from({ length: 9 }, (_, i): ShadowAct => ({ do: "step", toward: [2 * i + 1, i] })))).feet).toEqual([[8, 4]]);
    expect(readShadow(board, playAll(board, [{ do: "drag", part: "foot", to: [8, 8] }])).feet).toEqual([[8, 4]]);
    expect(playAll(board, [{ do: "drag", part: "dot", to: [0, 0] }]).dots).toEqual([[5, 1]]);
  });
  it.each([
    [[-1, 1], [1, 0], [1, -1]],
    [[-1, 0], [1, 0], [1, 0]],
    [[1, -1], [0, 1], [-1, 1]],
    [[0, -1], [0, 1], [0, 1]],
    [[1, 1], [-1, 0], [-1, -1]],
    [[1, 0], [0, 1], [0, 0]],
  ] as Point[][])("follows the arrow key, whichever way the line is drawn: line %j, key toward %j", (line, toward, foot) => {
    const board = shadow({ x: [-6, 6], y: [-6, 6], line, tasks: [{ t: "t", goal: { foot: [line[0] * 3, line[1] * 3] }, done: "d" }] });
    expect(readShadow(board, playAll(board, [{ do: "step", toward }])).feet).toEqual([foot]);
  });
  it("counts a goal when the learner lets go there, not while they pass over it", () => {
    const board = shadow({});
    const over: ShadowAct = { do: "drag", part: "foot", to: [3, 3] };
    expect(playAll(board, [over]).tasksDone).toBe(0);
    expect(playAll(board, [over, { do: "drag", part: "foot", to: [5, 5] }, { do: "drop" }]).tasksDone).toBe(0);
    expect(playAll(board, [over, { do: "drop" }]).tasksDone).toBe(1);
  });
  it("is smallest in what it leaves exactly where the leftover meets the line at a right angle", () => {
    const board = shadow({});
    const tries = [1, 2, 3, 4].map((steps) => readShadow(board, { ...startShadow(board), steps }));
    expect(tries.map((one) => [one.lost, one.check])).toEqual([[16, 4], [10, 2], [8, 0], [10, -2]]);
  });
  it("keeps and loses the same total whichever way the line points, and the line never loses its direction", () => {
    const board = shadow({ dots: [{ at: [3, 2] }, { at: [1, 4] }, { at: [2, 2] }], drag: ["line"], shows: ["split"], tasks: [{ t: "t", goal: { line: [0, 1] }, done: "d" }] });
    for (const to of [[1, 0], [3, 2], [0, 5], [0, 0]] as [number, number][]) {
      const { kept, lost } = readShadow(board, playAll(board, [{ do: "drag", part: "line", to }]));
      expect(kept + lost).toBeCloseTo(38);
    }
    expect(playAll(board, [{ do: "drag", part: "line", to: [0, 0] }]).line).toEqual([1, 1]);
  });
  it.each([
    [{ line: [0, 0] }, /needs a direction/],
    [{ dots: [{ at: [50, 1] }] }, /outside the picture/],
    [{ drag: ["foot", "dot"] }, /only thing that moves/],
    [{ tasks: [{ t: "t", goal: { foot: [3, 1] }, done: "d" }] }, /beside the line/],
    [{ dots: [{ at: [1, 1] }, { at: [2, 1] }] }, /several dots/],
    [{ line: [2, 2], tasks: [{ t: "t", goal: { foot: [3, 3] }, done: "d" }] }, /can't be reached/],
    [{ tasks: [{ t: "t", goal: { foot: [9, 9] }, done: "d" }] }, /can't be reached/],
    [{ tasks: [{ t: "t", goal: { dot: [2, 2] }, done: "d" }] }, /can't be reached/],
    [{ tasks: [{ t: "t", goal: { lostAtMost: 7 }, done: "d" }] }, /can't be reached/],
    [{ tasks: [{ t: "t", goal: { lostAtMost: 99 }, done: "d" }] }, /before the learner moves/],
    [{ tasks: [{ t: "t", goal: { foot: [3, 3] }, done: "d" }, { t: "t", goal: { lostAtMost: 8 }, done: "d" }] }, /as soon as the one before/],
    [{ dots: [{ at: [1, 1], t: "Maya" }, { at: [2, 1] }], drag: ["line"], shows: ["split"], tasks: [{ t: "t", goal: { line: [1, 0] }, done: "d" }] }, /single arrow/],
  ])("is refused when a learner could not finish it: %j", (extra, why) => expect(shadowProblems(shadow(extra)).join()).toMatch(why));
});

describe("a fit", () => {
  it("finds the line whose misses add up to 0 and cancel out along the way", () => {
    const board = fit({});
    const best = readFit(board, { ...startFit(board), from: 1, to: 4 });
    expect([best.total, best.misses]).toEqual([4, [1, -1, -1, 1]]);
    expect(bestLine(startFit(board).dots)).toEqual({ slope: 0.5, start: 1 });
    expect(bestLine([[3, 1], [3, 5]])).toBeNull();
  });
  it("moves a dot up and down only, and lets the best line follow it", () => {
    const board = fit({ line: undefined, dots: [{ at: [4, 4] }, { at: [5, 4] }], drag: ["dot"], dot: 1, readAt: 8, shows: ["reads"], tasks: [{ t: "t", goal: { readsAtLeast: 8 }, done: "d" }] });
    const moved = playFit(board, startFit(board), { do: "drag", part: "dot", to: [1, 5] });
    expect([moved.dots, readFit(board, moved).reads]).toEqual([[[4, 4], [5, 5]], 8]);
  });
  it("counts a goal when the learner lets go there, not while they pass over it", () => {
    const board = fit({});
    const over = [{ part: "from", to: [0, 1] }, { part: "to", to: [6, 4] }].reduce((state, one) => playFit(board, state, { do: "drag", ...one } as FitAct), startFit(board));
    expect(over.tasksDone).toBe(0);
    expect(playFit(board, playFit(board, over, { do: "drag", part: "to", to: [6, 7] }), { do: "drop" }).tasksDone).toBe(0);
    expect(playFit(board, over, { do: "drop" }).tasksDone).toBe(1);
  });
  it("starts again without forgetting what is done", () => {
    const board = fit({});
    const done = { ...startFit(board), from: 1, to: 4, tasksDone: 1 };
    expect(playFit(board, done, { do: "again" })).toEqual({ ...startFit(board), tasksDone: 1 });
  });
  it.each([
    [{ line: undefined }, /needs its two ends/],
    [{ drag: ["dot"] }, /needs its number/],
    [{ drag: ["dot"], dot: 9 }, /not there/],
    [{ line: undefined, drag: ["dot"], dot: 0, dots: [{ at: [2, 1] }, { at: [2, 5] }] }, /above each other/],
    [{ shows: ["reads"] }, /needs a place/],
    [{ line: { from: [6, 0], to: [0, 0] } }, /left to right/],
    [{ tasks: [{ t: "t", goal: { totalAtMost: 3 }, done: "d" }] }, /can't be reached/],
    [{ tasks: [{ t: "t", goal: { from: 9 }, done: "d" }] }, /can't be reached/],
    [{ drag: ["to"], tasks: [{ t: "t", goal: { from: 2 }, done: "d" }] }, /can't be reached/],
    [{ tasks: [{ t: "t", goal: { from: 0 }, done: "d" }] }, /before the learner moves/],
    [{ tasks: [{ t: "t", goal: { from: 1, to: 4 }, done: "d" }, { t: "t", goal: { totalAtMost: 4 }, done: "d" }] }, /as soon as the one before/],
    [{ dots: [{ at: [0, 2], t: "Maya" }, { at: [2, 1] }] }, /called by its name/],
  ])("is refused when a learner could not finish it: %j", (extra, why) => expect(fitProblems(fit(extra)).join()).toMatch(why));
});
