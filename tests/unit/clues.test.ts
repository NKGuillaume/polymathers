import path from "node:path";
import { describe, expect, it } from "vitest";
import { answersOf, crossingOf, playClues, rankOf, startClues, withTasksDone, type CluesAct, type Line } from "@/lib/clues";
import { CluesPartsSchema, cluesProblems, type CluesBoard } from "@/lib/content/clues";
import { loadContent } from "@/lib/content/load";
import { MachinePartsSchema, machineProblems } from "@/lib/content/machine";
import { PlaneSchema } from "@/lib/content/plane";
import { playMachine, startMachine, type MachineAct } from "@/lib/machine";
import { acrossPicture } from "@/lib/plane";
import { playCluesWhole, solveClues } from "./solve-board";

const root = path.resolve(__dirname, "../../content");
const figures = loadContent(root).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).flatMap((figure) => (figure.kind === "clues" ? [{ name: `${lesson.slug}: ${figure.caption}`, board: figure as CluesBoard }] : []))));
const TWO = [{ t: "A", x: 2, y: 1, is: 5 }, { t: "B", x: 1, y: 1, is: 3 }];
const parts = (extra: object = {}) => CluesPartsSchema.parse({ x: [0, 6], y: [0, 6], clues: TWO, spot: { at: [0, 0], t: "taste" }, shows: ["checks"], tasks: [{ t: "t", goal: { fits: true }, done: "d" }], hints: ["h"], ...extra });
const playAll = (board: CluesBoard, acts: CluesAct[]) => acts.reduce((state, act) => playCluesWhole(board, state, act), startClues(board));
const line = (x: number, y: number, is: number): Line => ({ x, y, is });

it("every clues picture in the real lessons can be finished, and no task is done at the start", () => {
  const stuck = figures.filter(({ board }) => !solveClues(board) || withTasksDone(board, startClues(board)).tasksDone > 0);
  expect(stuck.map(({ name }) => name)).toEqual([]);
});

describe("lines", () => {
  it.each([
    ["one", 2, [line(2, 1, 5), line(1, 1, 3)]],
    ["many", 1, [line(2, 1, 5), line(4, 2, 10)]],
    ["none", 1, [line(2, 1, 5), line(4, 2, 8)]],
    ["many", 1, [line(0, 2, 4), line(0, 1, 2)]],
    ["none", 1, [line(0, 2, 4), line(0, 1, 3)]],
    ["one", 2, [line(2, 1, 5), line(1, 1, 3), line(3, 2, 8)]],
    ["none", 2, [line(2, 1, 5), line(1, 1, 3), line(3, 2, 9)]],
    ["none", 2, [line(2, 1, 5), line(4, 2, 8), line(1, 1, 3)]],
    ["none", 1, [line(2, 1, 5), line(0, 0, 1)]],
    ["many", 1, [line(2, 1, 5), line(0, 0, 0)]],
    ["many", 0, [line(0, 0, 0)]],
  ] as const)("have %s answers at rank %i: %j", (answers, rank, lines) => {
    expect([answersOf([...lines]), rankOf([...lines])]).toEqual([answers, rank]);
  });

  it("cross where both hold, and nowhere when they run side by side", () => {
    expect(crossingOf(line(2, 1, 5), line(1, 1, 3))).toEqual([2, 1]);
    expect(crossingOf(line(2, 1, 5), line(4, 2, 8))).toBeNull();
  });

  it("are cut off at the edge of the picture", () => {
    const picture = { x: [0, 6] as [number, number], y: [0, 6] as [number, number] };
    expect(acrossPicture(picture, line(1, 1, 6))).toEqual([[0, 6], [6, 0]]);
    expect(acrossPicture(picture, line(0, 1, 2))).toEqual([[0, 2], [6, 2]]);
    expect(acrossPicture(picture, line(1, 0, 2))).toEqual([[2, 0], [2, 6]]);
    expect([acrossPicture(picture, line(1, 1, 0)), acrossPicture(picture, line(1, 1, 20))]).toEqual([null, null]);
    expect(PlaneSchema.safeParse({ ...picture, lines: [line(1, 1, 20)] }).error?.issues[0].message).toMatch(/misses the picture/);
    expect(PlaneSchema.safeParse({ ...picture, lines: [line(0, 0, 1)] }).success).toBe(false);
  });
});

describe("a clues picture", () => {
  it("counts a spot once it is let go, never on the way past", () => {
    const board = parts({ clues: [TWO[0]], tasks: [{ t: "t", goal: { found: 2 }, done: "d" }] });
    const past = ([[0, 5], [1, 3], [2, 1]] as const).reduce((state, [x, y]) => playClues(board, state, { do: "drag", to: [x, y] }), startClues(board));
    expect([past.tasksDone, past.found.length]).toEqual([0, 0]);
    const landed = playClues(board, past, { do: "drop" });
    expect(landed.found).toEqual([[2, 1]]);
    expect(playClues(board, playClues(board, landed, { do: "drag", to: [0, 5] }), { do: "drop" }).tasksDone).toBe(1);
  });

  it("is done once the spot fits every clue that shows", () => {
    expect(playAll(parts(), [{ do: "drag", to: [0, 5] }]).tasksDone).toBe(0);
    expect(playAll(parts(), [{ do: "drag", to: [2, 1] }]).tasksDone).toBe(1);
  });

  it("counts different spots that fit, and never the same one twice", () => {
    const board = parts({ clues: [TWO[0]], tasks: [{ t: "t", goal: { found: 2 }, done: "d" }] });
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [0, 5] }]).tasksDone).toBe(0);
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [1, 1] }, { do: "drag", to: [2, 1] }]).tasksDone).toBe(1);
  });

  it("brings a later clue in only when its turn comes", () => {
    const tasks = [{ t: "t", goal: { fits: true }, done: "d" }, { t: "t", goal: { fits: true }, done: "d" }];
    const board = parts({ clues: [TWO[0], { ...TWO[1], from: 1 }], tasks });
    expect(playAll(board, [{ do: "drag", to: [0, 5] }]).tasksDone).toBe(1);
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [1, 3] }]).tasksDone).toBe(1);
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [2, 1] }]).tasksDone).toBe(2);
  });

  it("counts a spot that already fits when the next clue arrives, so nobody has to leave it and come back", () => {
    const tasks = [{ t: "t", goal: { found: 2 }, done: "d" }, { t: "t", goal: { fits: true }, done: "d" }];
    const board = parts({ clues: [TWO[0], { ...TWO[1], from: 1 }], tasks });
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [2, 1] }]).tasksDone).toBe(2);
  });

  it("stops a dial at its limits and ignores one that is not there", () => {
    const board = parts({ dials: [{ clue: 1, part: "is", t: "rating", limits: [2, 4] }], tasks: [{ t: "t", goal: { answers: "none" }, done: "d" }] });
    const up: CluesAct = { do: "turn", dial: 0, by: 1 };
    expect(playAll(board, [up, up, up]).lines[1].is).toBe(4);
    expect(playAll(board, [{ do: "turn", dial: 7, by: 1 }]).lines).toEqual(startClues(board).lines);
  });

  it("turns two numbers with one dial, as when the same amount comes off a diagonal", () => {
    const diagonal = { clue: 0, part: "x", t: "diagonal", limits: [-2, 2], also: { clue: 1, part: "y" } };
    const tasks = [{ t: "t", goal: { answers: "many" }, done: "d" }];
    const board = parts({ clues: [{ t: "A", x: 2, y: 1, is: 0 }, { t: "B", x: 1, y: 2, is: 0 }], spot: undefined, dials: [diagonal], tasks });
    const { lines, tasksDone } = playAll(board, [{ do: "turn", dial: 0, by: -1 }]);
    expect([lines, tasksDone]).toEqual([[line(1, 1, 0), line(1, 1, 0)], 1]);
    expect(cluesProblems(parts({ dials: [{ ...diagonal, also: { clue: 1, part: "is" } }] })).join()).toMatch(/starts with the same one/);
  });

  it("takes one clue away from another and leaves the crossing where it was", () => {
    const board = parts({ moves: [{ key: "less", t: "A minus B", clue: 0, add: { clue: 1, times: -1 } }], tasks: [{ t: "t", goal: { line: { clue: 0, y: 0 } }, done: "d" }] });
    const { lines, tasksDone } = playAll(board, [{ do: "press", move: "less" }]);
    expect([lines[0], tasksDone, crossingOf(lines[0], lines[1])]).toEqual([line(1, 0, 2), 1, [2, 1]]);
  });

  it("starts over without forgetting the tasks that are done", () => {
    const after = playAll(parts(), [{ do: "drag", to: [2, 1] }, { do: "again" }]);
    expect([after.spot, after.tasksDone]).toEqual([[0, 0], 1]);
  });

  it.each([
    [{ spot: undefined, tasks: [{ t: "t", goal: { answers: "one" }, done: "d" }] }, /spot to drag, a dial to turn or a step/],
    [{ spot: undefined, dials: [{ clue: 0, part: "is", t: "r", limits: [0, 9] }] }, /only a spot can fit/],
    [{ dials: [{ clue: 4, part: "is", t: "r", limits: [0, 9] }] }, /not there/],
    [{ dials: [{ clue: 0, part: "is", t: "r", limits: [6, 9] }] }, /outside its limits/],
    [{ spot: { at: [9, 9], t: "taste" } }, /outside the picture/],
    [{ clues: [{ ...TWO[0], from: 1 }] }, /from the start/],
    [{ moves: [{ key: "a", t: "a", clue: 0, by: 2 }, { key: "a", t: "b", clue: 0, by: 3 }] }, /share a key/],
  ])("is refused when it cannot work: %j", (extra, message) => {
    expect(cluesProblems(parts(extra)).join()).toMatch(message);
  });

  it("refuses a step that would lose a clue", () => {
    const withMove = (move: object) => () => parts({ moves: [{ key: "a", t: "a", clue: 0, ...move }] });
    expect(withMove({ by: 0 })).toThrow(/loses a clue/);
    expect(withMove({})).toThrow(/stretches a clue/);
    expect(withMove({ add: { clue: 0, times: 1 } })).toThrow(/not added to itself/);
  });
});

describe("an arrow that has to stay on its line", () => {
  const spread = (extra: object = {}) => MachinePartsSchema.parse({ x: [-4, 4], y: [-4, 4], start: { columns: [[2, 1], [1, 2]] }, arrow: { at: [1, 0], t: "taste" }, drag: ["arrow"], shows: ["lands"], tasks: [{ t: "t", goal: { times: 3 }, done: "d" }], hints: ["h"], ...extra });
  const dragTo = (to: [number, number]): MachineAct => ({ do: "drag", part: "arrow", to });

  it("counts only when it lands on that many times itself", () => {
    const board = spread();
    const doneAt = (to: [number, number]) => playMachine(board, playMachine(board, startMachine(board), dragTo(to)), { do: "drop" }).tasksDone;
    expect([doneAt([1, 1]), doneAt([-1, -1]), doneAt([1, -1]), doneAt([0, 1]), doneAt([0, 0])]).toEqual([1, 1, 0, 0, 0]);
  });

  it("needs an arrow", () => {
    expect(machineProblems(spread({ arrow: undefined, drag: ["first"], shows: ["matrix"] })).join()).toMatch(/needs an arrow/);
  });
});
