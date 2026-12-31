import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { answersOf, canTurn, cluesMovesNow, cluesNow, crossingOf, dialsNow, playClues, rankOf, startClues, withTasksDone, type CluesAct, type Line } from "@/lib/clues";
import { Clues } from "@/components/lesson/Clues";
import { Plane } from "@/components/lesson/Plane";
import { CluesPartsSchema, cluesProblems, type CluesBoard } from "@/lib/content/clues";
import { loadContent } from "@/lib/content/load";
import { MachinePartsSchema, machineProblems } from "@/lib/content/machine";
import { PlaneSchema } from "@/lib/content/plane";
import { playMachine, startMachine, type MachineAct } from "@/lib/machine";
import { acrossPicture } from "@/lib/plane";
import { playCluesWhole, solveClues } from "./solve-board";

vi.mock("next/navigation", () => ({ usePathname: () => "/lesson/any" }));

const root = path.resolve(__dirname, "../../content");
const figures = loadContent(root).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).flatMap((figure) => (figure.kind === "clues" ? [{ name: `${lesson.slug}: ${figure.caption}`, board: figure as CluesBoard }] : []))));
const TWO = [{ t: "A", x: 2, y: 1, is: 5 }, { t: "B", x: 1, y: 1, is: 3 }];
const parts = (extra: object = {}) => CluesPartsSchema.parse({ x: [0, 6], y: [0, 6], clues: TWO, spot: { at: [0, 0], t: "taste" }, shows: ["checks"], tasks: [{ t: "t", goal: { fits: true }, done: "d" }], hints: ["h"], ...extra });
const playAll = (board: CluesBoard, acts: CluesAct[]) => acts.reduce((state, act) => playCluesWhole(board, state, act), startClues(board));
const line = (x: number, y: number, is: number): Line => ({ x, y, is });

it("every clues picture in the real lessons can be finished, and no task is done before the learner does something, also after Start again", () => {
  const isDoneAlready = (board: CluesBoard) => board.tasks.some((_, tasksDone) => withTasksDone(board, { ...startClues(board), tasksDone }).tasksDone > tasksDone);
  const stuck = figures.filter(({ board }) => !solveClues(board) || isDoneAlready(board));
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
    expect([acrossPicture(picture, line(1, 1, 0)), acrossPicture(picture, line(1, 1, 20)), acrossPicture(picture, line(-3, -2.8, -34.8))]).toEqual([null, null, null]);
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

  it("is not done while the spot is still held, only once it is let go there", () => {
    const over = playClues(parts(), startClues(parts()), { do: "drag", to: [2, 1] });
    const past = playClues(parts(), playClues(parts(), over, { do: "drag", to: [5, 5] }), { do: "drop" });
    expect([over.tasksDone, past.tasksDone, playClues(parts(), over, { do: "drop" }).tasksDone]).toEqual([0, 0, 1]);
  });

  it("keeps the spot on the lines of the grid", () => {
    expect(playClues(parts(), startClues(parts()), { do: "drag", to: [2.4, 99] }).spot).toEqual([2, 6]);
  });

  it("forgets the spots it found once a line changes", () => {
    const board = parts({ clues: [TWO[0]], dials: [{ clue: 0, part: "is", t: "r", limits: [4, 6] }], tasks: [{ t: "t", goal: { found: 3 }, done: "d" }] });
    expect(playAll(board, [{ do: "drag", to: [2, 1] }]).found).toHaveLength(1);
    expect(playAll(board, [{ do: "drag", to: [2, 1] }, { do: "turn", dial: 0, by: 1 }]).found).toEqual([]);
  });

  it("shows a clue, a dial and a step only when their turn comes", () => {
    const tasks = [{ t: "t", goal: { fits: true }, done: "d" }, { t: "t", goal: { answers: "none" }, done: "d" }];
    const board = parts({ clues: [TWO[0], { ...TWO[1], from: 1 }], dials: [{ clue: 0, part: "is", t: "r", limits: [2, 6], from: 1 }], moves: [{ key: "twice", t: "twice", clue: 0, by: 2, from: 1 }], tasks });
    const seen = (tasksDone: number) => [cluesNow, dialsNow, cluesMovesNow].map((now) => now(board, { ...startClues(board), tasksDone }).length);
    expect([seen(0), seen(1)]).toEqual([[1, 0, 0], [2, 1, 1]]);
    expect(playAll(board, [{ do: "turn", dial: 0, by: 1 }, { do: "press", move: "twice" }]).lines).toEqual(startClues(board).lines);
  });

  it("counts the spots of each task from zero", () => {
    const tasks = [2, 2].map((found) => ({ t: "t", goal: { found }, done: "d" }));
    const board = parts({ clues: [TWO[0]], tasks });
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [1, 3] }]).tasksDone).toBe(1);
    expect(playAll(board, [{ do: "drag", to: [0, 5] }, { do: "drag", to: [1, 3] }, { do: "drag", to: [2, 1] }]).tasksDone).toBe(1);
  });

  it("does not finish a task with a dial that would not turn", () => {
    const board = parts({ dials: [{ clue: 0, part: "is", t: "r", limits: [5, 9] }], tasks: [{ t: "t", goal: { answers: "one" }, done: "d" }] });
    expect(playAll(board, [{ do: "turn", dial: 0, by: -1 }]).tasksDone).toBe(0);
  });

  it("leaves the crossing where it is, however often a row is divided", () => {
    const board = parts({ moves: [{ key: "third", t: "÷ 3", clue: 1, by: -0.3333333333 }], shows: ["answers"], tasks: [{ t: "t", goal: { line: { clue: 0, x: 7 } }, done: "d" }] });
    const { lines } = playAll(board, Array.from({ length: 5 }, () => ({ do: "press", move: "third" })));
    const [across, up] = crossingOf(lines[0], lines[1])!;
    expect([across, up].map((n) => Number(n.toFixed(3)))).toEqual([2, 1]);
  });

  it("refuses a step whose numbers no longer fit the page, or whose line leaves the picture", () => {
    const growing = parts({ moves: [{ key: "ten", t: "× 10", clue: 0, by: 10 }], tasks: [{ t: "t", goal: { line: { clue: 0, x: 7 } }, done: "d" }] });
    expect(playAll(growing, [{ do: "press", move: "ten" }, { do: "press", move: "ten" }]).lines[0]).toEqual(line(20, 10, 50));
    const leaving = parts({ clues: [{ t: "A", x: 1, y: 0, is: 5 }, { t: "B", x: 1, y: 0, is: 1 }], moves: [{ key: "add", t: "A + 9B", clue: 0, add: { clue: 1, times: -0.5 } }], tasks: [{ t: "t", goal: { line: { clue: 0, x: 7 } }, done: "d" }] });
    expect(playAll(leaving, [{ do: "press", move: "add" }]).lines[0]).toEqual(line(1, 0, 5));
  });

  it("lets a dial come back when a step has carried its number past the limits", () => {
    const board = parts({ dials: [{ clue: 0, part: "is", t: "r", limits: [4, 6] }], moves: [{ key: "less", t: "A minus B", clue: 0, add: { clue: 1, times: -1 } }], tasks: [{ t: "t", goal: { line: { clue: 0, x: 7 } }, done: "d" }] });
    const state = playAll(board, [{ do: "press", move: "less" }]);
    const [dial] = dialsNow(board, state);
    expect([state.lines[0].is, canTurn(state, dial, -1), canTurn(state, dial, 1)]).toEqual([2, false, true]);
    expect(playClues(board, state, { do: "turn", dial: 0, by: 1 }).lines[0].is).toBe(3);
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
    [{ dials: [{ clue: 0, part: "is", t: "r", limits: [0, 9], also: { clue: 4, part: "is" } }] }, /not there/],
    [{ moves: [{ key: "a", t: "a", clue: 0, add: { clue: 4, times: 1 } }] }, /not there/],
    [{ tasks: [{ t: "t", goal: { line: { clue: 4, x: 1 } }, done: "d" }] }, /not there/],
    [{ spot: undefined, moves: [{ key: "a", t: "a", clue: 0, by: 2 }], tasks: [{ t: "t", goal: { answers: "one" }, done: "d" }] }, /only a spot can fit/],
    [{ clues: [TWO[0], { ...TWO[1], is: 40 }] }, /misses the picture/],
    [{ clues: [TWO[0], { ...TWO[1], t: "A" }] }, /share a name/],
    [{ shows: ["checks", "checks"] }, /shows once/],
    [{ clues: [TWO[0], { ...TWO[1], is: 2.5 }], dials: [{ clue: 1, part: "is", t: "r", limits: [0, 9] }] }, /between two whole numbers/],
    [{ dials: [{ clue: 0, part: "is", t: "r", limits: [0, 9] }, { clue: 0, part: "is", t: "s", limits: [0, 9] }] }, /turn the same number/],
    [{ clues: [TWO[0], { ...TWO[1], from: 1 }], moves: [{ key: "a", t: "a", clue: 0, add: { clue: 1, times: 1 } }] }, /comes later/],
    [{ tasks: [{ t: "t", goal: { line: { clue: 0, x: 1 } }, done: "d" }] }, /nothing changes/],
    [{ moves: [{ key: "a", t: "a", clue: 0, by: 2, from: 1 }] }, /after the last task/],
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
    expect(withMove({ by: 1 })).toThrow(/changes something/);
    expect(withMove({ add: { clue: 1, times: 0 } })).toThrow(/changes something/);
  });
});

describe("what a clues picture shows", () => {
  const html = (extra: object = {}) => renderToStaticMarkup(createElement(Clues, { board: parts(extra), caption: "c", alt: "a" }));
  const said = (markup: string) => markup.match(/sr-only" role="status">([^<]*)</)?.[1];

  it("says every equation, what the spot fits and how many spots fit", () => {
    expect(said(html({ spot: { at: [0, 3], t: "taste" }, shows: ["answers", "rank"] }))).toBe("A: 2 × across + 1 × up = 5. B: 1 × across + 1 × up = 3. taste at [0, 3] fits B. Spots that fit: exactly one spot. Rank 2");
    expect(said(html({ clues: [TWO[0]] }))).toBe("A: 2 × across + 1 × up = 5. taste at [0, 0] fits none of them");
  });

  it("draws every clue that shows, with its name", () => {
    expect([...html().matchAll(/<tspan[^>]*>([AB])</g)].map(([, name]) => name)).toEqual(["A", "B"]);
  });

  it("marks a dial button that can go no further", () => {
    const buttons = html({ dials: [{ clue: 1, part: "is", t: "rating", limits: [3, 5] }] });
    expect(buttons).toMatch(/aria-disabled="true" aria-label="Less: rating"/);
    expect(buttons).toMatch(/aria-disabled="false" aria-label="More: rating"/);
  });

  it("draws every line with its name inside the picture, and no two names on one spot", () => {
    const same = [1, 2, 3].map((times) => ({ x: 2 * times, y: times, is: 5 * times, t: `film ${times}` }));
    const flat = [{ x: 0, y: 1, is: 6, t: "top" }, { x: 0, y: 1, is: 0, t: "bottom" }];
    const names = [same, flat].flatMap((lines) => {
      const drawn = renderToStaticMarkup(createElement(Plane, { plane: PlaneSchema.parse({ x: [0, 6], y: [0, 6], lines }), help: 0, alt: "a" }));
      const height = Number(drawn.match(/viewBox="0 0 \S+ (\S+)"/)![1]);
      return [...drawn.matchAll(/<tspan x="([^"]+)" y="([^"]+)">(?:film \d|top|bottom)</g)].map(([, x, y]) => ({ x, y: Number(y), height }));
    });
    expect(names).toHaveLength(5);
    expect(names.filter(({ y, height }) => y < 8 || y > height)).toEqual([]);
    expect(new Set(names.slice(0, 3).map(({ x, y }) => `${x} ${y}`)).size).toBe(3);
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

  it("counts a factor with more than two decimals", () => {
    const board = spread({ start: { columns: [[0.125, 0], [0, 0.125]] }, tasks: [{ t: "t", goal: { times: 0.125 }, done: "d" }] });
    expect(playMachine(board, playMachine(board, startMachine(board), dragTo([3, 1])), { do: "drop" }).tasksDone).toBe(1);
  });

  it("needs an arrow", () => {
    expect(machineProblems(spread({ arrow: undefined, drag: ["first"], shows: ["matrix"] })).join()).toMatch(/needs an arrow/);
  });
});
