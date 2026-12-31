import path from "node:path";
import { describe, expect, it } from "vitest";
import { angle, cosine, fits, play, startBoard, type BoardAct } from "@/lib/board";
import { BoardPartsSchema, boardProblems, type Board } from "@/lib/content/board";
import { loadContent } from "@/lib/content/load";
import { snapTo, steppedBy, tidy } from "@/lib/plane";
import { solveBoard } from "./solve-board";

const root = path.resolve(__dirname, "../../content");
const boards = loadContent(root).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).flatMap((figure) => (figure.kind === "board" ? [[`${lesson.slug}: ${figure.caption}`, figure as Board] as const] : []))));
const board = (extra: object) => BoardPartsSchema.parse({ x: [-6, 6], y: [-6, 6], arrows: [{ at: [3, 1] }], drag: 0, shows: ["list"], tasks: [{ t: "t", goal: { at: [1, 3] }, done: "d" }], hints: ["h"], ...extra });
const playAll = (one: Board, acts: BoardAct[]) => acts.reduce((state, act) => play(one, state, act), startBoard(one));

it("every board in the real lessons can be finished, and no task is done at the start", () => {
  const stuck = [...new Map(boards)].filter(([, one]) => {
    const steps = solveBoard(one);
    return steps?.length !== one.tasks.length || steps.some((acts) => !acts.length);
  });
  expect(stuck.map(([name]) => name)).toEqual([]);
});

describe("a board", () => {
  it("keeps a dragged tip on the grid, however far or oddly it is dragged", () => {
    const one = board({});
    for (const to of [[999, -999], [2.4, 2.6], [-0.2, 0.2]] as [number, number][]) {
      const [tip] = playAll(one, [{ do: "drag", arrow: 0, to }]).tips;
      expect(tip).toEqual(snapTo(one, to));
      expect(Object.is(tip[0], -0) || Object.is(tip[1], -0)).toBe(false);
    }
  });

  it("ignores a move that is not on offer yet", () => {
    const one = board({ moves: [{ key: "twice", t: "×2", from: 1, times: 2 }] });
    expect(playAll(one, [{ do: "press", move: "twice" }]).tips).toEqual([[3, 1]]);
    expect(playAll(one, [{ do: "drag", arrow: 0, to: [1, 3] }, { do: "press", move: "twice" }]).tips).toEqual([[2, 6]]);
  });

  it("says that a move would leave the picture before making it", () => {
    const one = board({ moves: [{ key: "twice", t: "×2", times: 2 }] });
    const near = startBoard(one);
    expect(fits(one, one.moves[0], near)).toBe(true);
    expect(fits(one, one.moves[0], play(one, near, { do: "press", move: "twice" }))).toBe(false);
  });

  it("counts two recipes for one spot, and forgets them when an arrow is switched off", () => {
    const one = board({ drag: undefined, amounts: { limits: [-3, 3], start: [0, 0, 0] }, switches: 0, shows: ["recipes"], arrows: [{ at: [1, 0] }, { at: [0, 1] }, { at: [1, 1] }], stars: [{ at: [2, 1] }], tasks: [{ t: "t", goal: { recipes: 2 }, done: "d" }] });
    const both = playAll(one, [{ do: "turn", arrow: 0, to: 2 }, { do: "turn", arrow: 1, to: 1 }, { do: "turn", arrow: 0, to: 1 }, { do: "turn", arrow: 1, to: 0 }, { do: "turn", arrow: 2, to: 1 }]);
    expect([both.recipes, both.tasksDone]).toEqual([[[2, 1, 0], [1, 0, 1]], 1]);
    expect(play(one, both, { do: "switch", arrow: 2 }).recipes).toEqual([]);
  });

  it("pulls a dial inside the limits that a move sets", () => {
    const one = board({ drag: undefined, amounts: { limits: [-3, 3], start: [-3] }, shows: ["mix"], moves: [{ key: "no-negatives", t: "No negatives", limits: [0, 3] }] });
    expect(playAll(one, [{ do: "press", move: "no-negatives" }]).amounts).toEqual([0]);
  });

  it("gives no angle or similarity for an arrow with no length", () => {
    expect([cosine([0, 0], [1, 1]), angle([0, 0], [1, 1])]).toEqual([null, null]);
    expect(cosine([5, 5], [1, 1])).toBeCloseTo(1);
    expect([angle([1, 0], [0, 4]), angle([2, 1], [-2, -1])]).toEqual([90, 180]);
  });

  it("moves one square for an arrow key, stops at the edge, and leaves other keys alone", () => {
    const one = board({});
    expect(steppedBy(one, [6, 0], "ArrowRight")).toEqual([6, 0]);
    expect(steppedBy(one, [6, 0], "ArrowDown")).toEqual([6, -1]);
    expect([steppedBy(one, [0, 0], "Enter"), steppedBy(one, [0, 0], "toString")]).toEqual([null, null]);
    expect(tidy(0.1 + 0.2)).toBe(0.3);
  });

  it.each([
    [{ drag: 4 }, /arrow that is not there/],
    [{ amounts: { limits: [0, 3], start: [1] } }, /either dragged .* or mixed/],
    [{ drag: undefined, amounts: { limits: [0, 3], start: [9] } }, /outside its limits/],
    [{ shows: ["cosine"] }, /need another arrow/],
    [{ shows: ["recipes"] }, /need amounts/],
    [{ tasks: [{ t: "t", goal: { pressed: "nope" }, done: "d" }] }, /not there/],
    [{ moves: [{ key: "k", t: "t", swap: { arrow: 0, to: [50, 50] } }] }, /outside the picture/],
    [{ tasks: [{ t: "t", goal: { painted: 3 }, done: "d" }] }, /needs paint/],
  ])("is refused when a learner could not finish it: %j", (extra, why) => {
    expect(boardProblems(board(extra)).join()).toMatch(why);
  });
});
