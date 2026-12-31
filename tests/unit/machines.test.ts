import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";
import type { Figure } from "@/lib/content/figure";
import { MachinePartsSchema, machineProblems, type MachineBoard } from "@/lib/content/machine";
import { SheetPartsSchema, sheetProblems, type Sheet } from "@/lib/content/sheet";
import { carry, grab, isHeldBy } from "@/lib/hold";
import { landing, playMachine, startMachine, staysInPicture, wholeMachine, type MachineAct } from "@/lib/machine";
import { after, areaOf, DOES_NOTHING, saysCorners, saysMachine, send, type Machine } from "@/lib/matrix";
import type { Point } from "@/lib/plane";
import { NEW_SHEET, playSheet, type SheetAct } from "@/lib/sheet";
import { solveMachine, solveSheet } from "./solve-board";

const root = path.resolve(__dirname, "../../content");
const placed = loadContent(root).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).map((figure) => [`${lesson.slug}: ${figure.caption}`, figure] as const)));
const ofKind = <Kind extends Figure["kind"]>(kind: Kind) => [...new Map(placed.flatMap(([name, figure]) => (figure.kind === kind ? [[name, figure as Extract<Figure, { kind: Kind }>] as const] : [])))];

const TURN: Machine["columns"] = [[0, 1], [-1, 0]];
const WIDE: Machine["columns"] = [[2, 0], [0, 1]];
const FLAT: Machine["columns"] = [[1, 0], [0, 0]];
const machine = (extra: object) => MachinePartsSchema.parse({ x: [-6, 6], y: [-6, 6], drag: ["first", "second"], shows: ["matrix"], tasks: [{ t: "t", goal: { first: [0, 1] }, done: "d" }], hints: ["h"], ...extra });
const sheet = (extra: object) => SheetPartsSchema.parse({ name: "scores", rows: ["a", "b"], columns: ["c", "d", "e"], cells: [[1, 2, 3], [4, 5, 6]], tasks: [{ t: "t", goal: { cell: [1, 2], isFlipped: true }, done: "d" }], hints: ["h"], ...extra });
const playAll = (board: MachineBoard, acts: MachineAct[]) => acts.flatMap((act): MachineAct[] => (act.do === "drag" ? [act, { do: "drop" }] : [act])).reduce((state, act) => playMachine(board, state, act), startMachine(board));
const pressAll = (board: MachineBoard, ...keys: string[]) => playAll(board, keys.map((move) => ({ do: "press", move })));
const staysPut = (board: MachineBoard): MachineAct[] => {
  const { machine: { columns, shift }, arrow } = startMachine(board);
  const spots = { first: columns[0], second: columns[1], middle: shift, arrow };
  return board.drag.map((part) => ({ do: "drag", part, to: spots[part] }));
};

describe("in the real lessons", () => {
  it("every machine can be finished, also after Start again, and none is done before it is touched", () => {
    const stuck = ofKind("machine").filter(([, board]) => solveMachine(board)?.length !== board.tasks.length || playAll(board, staysPut(board)).tasksDone > 0);
    expect(stuck.map(([name]) => name)).toEqual([]);
  });

  it("every table can be finished", () => {
    expect(ofKind("sheet").filter(([, one]) => solveSheet(one as Sheet)?.length !== one.tasks.length).map(([name]) => name)).toEqual([]);
  });
});

describe("a machine", () => {
  it("runs the first one first", () => {
    const turn: Machine = { columns: TURN, shift: [0, 0] };
    const wide: Machine = { columns: WIDE, shift: [0, 0] };
    expect(send(after(wide, turn), [3, 1])).toEqual(send(wide, send(turn, [3, 1])));
    expect(after(wide, turn)).not.toEqual(after(turn, wide));
  });

  it("sends every point where running both machines by hand sends it, moves included", () => {
    const some: Machine[] = [DOES_NOTHING, { columns: TURN, shift: [3, -2] }, { columns: [[0.5, 1], [-1, 2]], shift: [-1, 0.5] }, { columns: FLAT, shift: [2, 2] }];
    for (const first of some) for (const second of some) for (const point of [[0, 0], [2, 3], [-1, 0.5]] as Point[]) expect(send(after(second, first), point)).toEqual(send(second, send(first, point)));
  });

  it("multiplies areas when two run in a row", () => {
    const lean: Machine = { columns: [[2, 1], [1, 3]], shift: [4, 4] };
    const mirror: Machine = { columns: [[-1, 0], [0, 2]], shift: [0, 0] };
    expect(areaOf(after(mirror, lean))).toBe(areaOf(mirror) * areaOf(lean));
  });

  it("undoes the last move only, and gets stuck on a flat one", () => {
    const board = machine({ drag: [], moves: [{ key: "turn", t: "Turn", columns: TURN }, { key: "flat", t: "Flat", columns: FLAT }, { key: "undo", t: "Undo", undo: true }], tasks: [{ t: "t", goal: { isStuck: true }, done: "d" }] });
    const press = (...keys: string[]) => playAll(board, keys.map((move) => ({ do: "press", move })));
    expect(press("turn", "turn", "undo").machine.columns).toEqual(TURN);
    expect(press("undo").machine).toEqual(DOES_NOTHING);
    expect([press("flat", "undo").isStuck, press("flat", "undo").tasksDone]).toEqual([true, 1]);
    expect(press("flat", "undo", "turn").isStuck).toBe(false);
  });

  it("runs a pressed move after what is there, never before it", () => {
    const board = machine({ drag: [], moves: [{ key: "turn", t: "Turn", columns: TURN }, { key: "wide", t: "Wide", columns: WIDE }, { key: "move", t: "Move", shift: [3, 0] }], tasks: [{ t: "t", goal: { ran: ["turn"] }, done: "d" }] });
    expect(pressAll(board, "turn", "wide").machine.columns).toEqual([[0, 1], [-2, 0]]);
    expect(pressAll(board, "wide", "turn").machine.columns).toEqual([[0, 2], [-1, 0]]);
    expect([pressAll(board, "move", "turn").machine.shift, pressAll(board, "turn", "move").machine.shift]).toEqual([[0, 3], [3, 0]]);
  });

  it("counts a corrected mistake once everything is undone", () => {
    const board = machine({ drag: [], moves: [{ key: "turn", t: "Turn", columns: TURN }, { key: "wide", t: "Wide", columns: WIDE }, { key: "undo", t: "Undo", undo: true }], tasks: [{ t: "t", goal: { ran: ["wide", "undo"] }, done: "d" }] });
    expect(pressAll(board, "turn", "undo", "wide", "undo").tasksDone).toBe(1);
    expect(pressAll(board, "turn", "wide", "undo").tasksDone).toBe(0);
  });

  it("offers a move only from its task on", () => {
    const board = machine({ drag: ["first"], moves: [{ key: "wide", t: "Wide", from: 1, columns: WIDE }], tasks: [{ t: "t", goal: { first: [0, 1] }, done: "d" }, { t: "t", goal: { ran: ["wide"] }, done: "d" }] });
    expect(pressAll(board, "wide").machine).toEqual(DOES_NOTHING);
    expect(playAll(board, [{ do: "drag", part: "first", to: [0, 1] }, { do: "press", move: "wide" }]).tasksDone).toBe(2);
  });

  it("judges a drag where it is dropped, not on the way there", () => {
    const board = machine({ tasks: [{ t: "t", goal: { first: [2, 0] }, done: "d" }, { t: "t", goal: { first: [3, 0] }, done: "d" }] });
    const onTheWay: MachineAct[] = [{ do: "drag", part: "first", to: [2, 0] }, { do: "drag", part: "first", to: [3, 0] }];
    const dragged = onTheWay.reduce((state, act) => playMachine(board, state, act), startMachine(board));
    expect([dragged.tasksDone, playMachine(board, dragged, { do: "drop" }).tasksDone]).toEqual([0, 0]);
    expect(playAll(board, onTheWay).tasksDone).toBe(2);
  });

  it("forgets what was pressed before a drag", () => {
    const board = machine({ moves: [{ key: "flat", t: "Flat", columns: FLAT }, { key: "undo", t: "Undo", undo: true }] });
    const { ran, earlier, isStuck } = playAll(board, [{ do: "press", move: "flat" }, { do: "press", move: "undo" }, { do: "drag", part: "first", to: [2, 0] }]);
    expect([ran, earlier, isStuck]).toEqual([[], [], false]);
  });

  it("comes home exactly after many small steps, and gets stuck on a second flat move too", () => {
    const board = machine({ drag: [], moves: [{ key: "half", t: "Halve", columns: [[0.5, 0], [0, 0.5]] }, { key: "double", t: "Double", columns: [[2, 0], [0, 2]] }, { key: "flat", t: "Flat", columns: FLAT }, { key: "undo", t: "Undo", undo: true }], tasks: [{ t: "t", goal: { isStuck: true }, done: "d" }] });
    expect(pressAll(board, "half", "half", "half", "half", "double", "double", "double", "double").machine).toEqual(DOES_NOTHING);
    expect(pressAll(board, "half", "half", "half", "half", "undo").isStuck).toBe(false);
    expect(pressAll(board, "flat", "flat", "undo").isStuck).toBe(true);
  });

  it("says where things land in words", () => {
    const moved: Machine = { columns: TURN, shift: [3, 1] };
    expect(saysMachine(moved)).toBe("A machine sends [1, 0] to [0, 1] and [0, 1] to [\u22121, 0], and moves the middle to [3, 1]");
    expect(saysCorners("poster", moved)).toBe("The corners of the poster are now at [3, 1], [3, 3], [0, 3], [0, 1]");
  });

  it("drops a part on the grid however far it is dragged, and ignores parts that are fixed", () => {
    const board = machine({ drag: ["first"] });
    expect(playAll(board, [{ do: "drag", part: "first", to: [99, -99] }]).machine.columns[0]).toEqual([6, -6]);
    expect(playAll(board, [{ do: "drag", part: "second", to: [3, 3] }]).machine).toEqual(DOES_NOTHING);
  });

  it("keeps finished tasks after Start again", () => {
    const board = machine({ tasks: [{ t: "t", goal: { first: [0, 1] }, done: "d" }, { t: "t", goal: { second: [2, 2] }, done: "d" }] });
    const again = playAll(board, [{ do: "drag", part: "first", to: [0, 1] }, { do: "again" }]);
    expect([again.tasksDone, again.machine]).toEqual([1, DOES_NOTHING]);
  });

  it("says when a move would leave the picture", () => {
    const board = machine({ x: [-3, 3], y: [-4, 4], drag: [], shape: "poster", moves: [{ key: "wide", t: "Wide", columns: WIDE }], tasks: [{ t: "t", goal: { ran: ["wide"] }, done: "d" }] });
    expect(staysInPicture(board, startMachine(board), board.moves[0])).toBe(false);
    expect(staysInPicture(machine({ ...board, x: [-6, 6] }), startMachine(board), board.moves[0])).toBe(true);
    const alreadyWide = machine({ ...board, x: [-6, 6], before: { columns: WIDE } });
    expect(staysInPicture(alreadyWide, startMachine(alreadyWide), alreadyWide.moves[0])).toBe(false);
    const low = machine({ ...board, x: [-6, 6], y: [-1, 3], moves: [{ key: "move", t: "Move", shift: [0, -1] }, { key: "turn", t: "Turn", columns: TURN }] });
    expect(staysInPicture(low, pressAll(low, "move"), low.moves[1])).toBe(true);
  });

  it("does not count an area of 0 when a landing spot just sits in the middle", () => {
    const board = machine({ tasks: [{ t: "t", goal: { area: 0 }, done: "d" }] });
    expect(playAll(board, [{ do: "drag", part: "second", to: [0, 0] }]).tasksDone).toBe(0);
    expect(playAll(board, [{ do: "drag", part: "second", to: [3, 0] }]).tasksDone).toBe(1);
  });

  it("runs its own machine after the one that came before", () => {
    const board = machine({ before: { columns: TURN }, arrow: { at: [2, 1], t: "corner" }, tasks: [{ t: "t", goal: { isBack: true }, done: "d" }] });
    const home = playAll(board, [{ do: "drag", part: "first", to: [0, -1] }, { do: "drag", part: "second", to: [1, 0] }]);
    expect([home.tasksDone, wholeMachine(board, home), landing(board, home)]).toEqual([1, DOES_NOTHING, [2, 1]]);
  });

  it.each([
    [{ drag: [] }, /something to drag or a move/],
    [{ drag: ["first", "first"] }, /dragged once/],
    [{ drag: ["first", "middle"] }, /not both/],
    [{ drag: ["arrow"] }, /needs an arrow/],
    [{ arrow: { at: [50, 0], t: "a" } }, /outside the picture/],
    [{ start: { columns: [[0.5, 0], [0, 1]] } }, /between its lines/],
    [{ before: { columns: FLAT } }, /flat machine did before/],
    [{ tasks: [{ t: "t", goal: { isBack: true }, done: "d" }] }, /before/],
    [{ tasks: [{ t: "t", goal: { isStuck: true }, done: "d" }] }, /flat machine/],
    [{ tasks: [{ t: "t", goal: { ran: ["nope"] }, done: "d" }] }, /not there/],
    [{ tasks: [{ t: "t", goal: { first: [50, 0] }, done: "d" }] }, /goal lies outside/],
    [{ drag: ["first"], tasks: [{ t: "t", goal: { second: [1, 1] }, done: "d" }] }, /cannot be dragged/],
    [{ moves: [{ key: "a", t: "a", from: 1, columns: TURN }] }, /after the last task/],
    [{ stars: [{ at: [40, 40] }] }, /star lies outside/],
    [{ start: { shift: [2, 0] } }, /outside the picture/],
    [{ moves: [{ key: "a", t: "a", columns: TURN }, { key: "a", t: "b", columns: WIDE }] }, /share a key/],
    [{ moves: [{ key: "wide", t: "Wide", columns: WIDE, from: 1 }, { key: "undo", t: "Undo", undo: true }], tasks: [{ t: "a", goal: { ran: ["wide"] }, done: "a" }, { t: "b", goal: { area: 1 }, done: "b" }] }, /comes later/],
    [{ moves: [{ key: "flat", t: "Flat", columns: [[1, 0], [0, 0]], from: 1 }, { key: "undo", t: "Undo", undo: true }], tasks: [{ t: "a", goal: { isStuck: true }, done: "a" }, { t: "b", goal: { area: 1 }, done: "b" }] }, /comes later/],
  ])("is refused when a learner could not finish it: %j", (extra, why) => {
    expect(machineProblems(machine(extra)).join()).toMatch(why);
  });
});

describe("a table", () => {
  const cell: [number, number] = [1, 2];
  it("counts a tap only on the side the task asks for", () => {
    const play = (...acts: SheetAct[]) => acts.reduce((state, act) => playSheet(sheet({}), state, act), NEW_SHEET).tasksDone;
    expect([play({ do: "tap", cell }), play({ do: "flip" }), play({ do: "flip" }, { do: "tap", cell }), play({ do: "tap", cell }, { do: "flip" })]).toEqual([0, 0, 1, 0]);
  });

  it.each([
    [{ cells: [[1, 2, 3]] }, /don't fit/],
    [{ cells: [[1, 2], [3, 4]] }, /don't fit/],
    [{ rows: ["a", "a"] }, /share a name/],
    [{ tasks: [{ t: "t", goal: { cell: [2, 0], isFlipped: false }, done: "d" }] }, /not there/],
  ])("is refused when it does not add up: %j", (extra, why) => {
    expect(sheetProblems(sheet(extra)).join()).toMatch(why);
  });
});

describe("a finger on a dot", () => {
  const [one, two] = [11, 12];
  it("counts as a drag only once the dot has moved", () => {
    const held = grab(null, one, true);
    expect(carry(held, [1, 0], [1, 0])?.hasMoved).toBe(false);
    expect(carry(carry(held, [1, 0], [2, 0]), [2, 0], [2, 0])?.hasMoved).toBe(true);
    expect(carry(null, [1, 0], [2, 0])).toBeNull();
  });

  it("keeps the dot when a second finger comes down, and starts afresh when the first one was lost", () => {
    const held = grab(grab(null, one, true), two, false);
    expect([isHeldBy(held, one), isHeldBy(held, two), isHeldBy(null, one)]).toEqual([true, false, false]);
    expect(isHeldBy(grab(held, two, true), two)).toBe(true);
  });
});
