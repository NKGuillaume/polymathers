import { movesNow, play, startBoard, type BoardAct, type BoardState } from "@/lib/board";
import { cluesMovesNow, dialsNow, playClues, startClues, type CluesAct, type CluesState } from "@/lib/clues";
import type { Board } from "@/lib/content/board";
import type { CluesBoard } from "@/lib/content/clues";
import type { Crowd } from "@/lib/content/crowd";
import type { MachineBoard } from "@/lib/content/machine";
import type { Motion } from "@/lib/content/motion";
import type { Sheet } from "@/lib/content/sheet";
import { dialPlaces, playCrowd, startCrowd, type CrowdAct, type CrowdState } from "@/lib/crowd";
import { machineMovesNow, playMachine, startMachine, staysInPicture, type MachineAct, type MachineState } from "@/lib/machine";
import { playMotion, startMotion, type MotionAct, type MotionState } from "@/lib/motion";
import { snapTo, type Point } from "@/lib/plane";
import { NEW_SHEET, playSheet, type SheetAct, type SheetState } from "@/lib/sheet";

const MOST_STATES = 60_000;
type Counted = { tasksDone: number };
type Puzzle<State extends Counted, Act> = { tasks: number; start: (tasksDone: number) => State; actsFrom: (state: State) => Act[]; play: (state: State, act: Act) => State; seenAs: (state: State) => string };
const range = ([low, high]: Point) => Array.from({ length: high - low + 1 }, (_, i) => low + i);

function actsFrom(board: Board, state: BoardState): BoardAct[] {
  const drags = board.drag === undefined ? [] : range(board.x).flatMap((x) => range(board.y).map((y): BoardAct => ({ do: "drag", arrow: board.drag!, to: snapTo(board, [x, y]) })));
  const turns = state.amounts.flatMap((_, arrow) => (state.on[arrow] ? range(state.limits).map((to): BoardAct => ({ do: "turn", arrow, to })) : []));
  const switches = board.switches !== undefined && state.tasksDone >= board.switches ? state.on.map((_, arrow): BoardAct => ({ do: "switch", arrow })) : [];
  return [...movesNow(board, state).map((move): BoardAct => ({ do: "press", move: move.key })), ...switches, ...turns, ...drags];
}
const seenAs = ({ tips, amounts, on, limits, painted, recipes, pressed }: BoardState) => JSON.stringify([tips, amounts, on, limits, painted.length, recipes.length, [...new Set(pressed)]]);

function nextTask<State extends Counted, Act>({ actsFrom, play, seenAs }: Puzzle<State, Act>, from: State): Act[] | null {
  let layer = [{ state: from, acts: [] as Act[] }];
  const seen = new Set([seenAs(from)]);
  while (layer.length && seen.size < MOST_STATES) {
    const next: typeof layer = [];
    for (const { state, acts } of layer)
      for (const act of actsFrom(state)) {
        const after = play(state, act);
        if (after.tasksDone > from.tasksDone) return [...acts, act];
        if (seen.has(seenAs(after))) continue;
        seen.add(seenAs(after));
        next.push({ state: after, acts: [...acts, act] });
      }
    layer = next;
  }
  return null;
}

function solve<State extends Counted, Act>(puzzle: Puzzle<State, Act>): Act[][] | null {
  const steps: Act[][] = [];
  let state = puzzle.start(0);
  while (state.tasksDone < puzzle.tasks) {
    const acts = nextTask(puzzle, state);
    if (!acts || !nextTask(puzzle, puzzle.start(state.tasksDone))) return null;
    state = acts.reduce(puzzle.play, state);
    steps.push(acts);
  }
  return steps;
}

export const solveBoard = (board: Board) =>
  solve<BoardState, BoardAct>({ tasks: board.tasks.length, start: (tasksDone) => ({ ...startBoard(board), tasksDone }), actsFrom: (state) => actsFrom(board, state), play: (state, act) => play(board, state, act), seenAs });

const machineActs = (board: MachineBoard, state: MachineState): MachineAct[] => [
  ...machineMovesNow(board, state).filter((move) => staysInPicture(board, state, move)).map((move): MachineAct => ({ do: "press", move: move.key })),
  ...board.drag.flatMap((part) => range(board.x).flatMap((x) => range(board.y).map((y): MachineAct => ({ do: "drag", part, to: [x, y] })))),
];
const LONGEST_RUN = 4;
const playWhole = (board: MachineBoard, state: MachineState, act: MachineAct) => (act.do === "drag" ? playMachine(board, playMachine(board, state, act), { do: "drop" }) : playMachine(board, state, act));
export const solveMachine = (board: MachineBoard) =>
  solve<MachineState, MachineAct>({
    tasks: board.tasks.length,
    start: (tasksDone) => ({ ...startMachine(board), tasksDone }),
    actsFrom: (state) => [{ do: "again" }, ...(state.ran.length < LONGEST_RUN ? machineActs(board, state) : [])],
    play: (state, act) => playWhole(board, state, act),
    seenAs: (state) => JSON.stringify(state),
  });

export const solveMotion = (motion: Motion) =>
  solve<MotionState, MotionAct>({
    tasks: motion.tasks.length,
    start: (tasksDone) => ({ ...startMotion(motion), tasksDone }),
    actsFrom: ({ points }) => [{ do: "play" }, ...points.flatMap((_, second) => range(motion.y).map((to): MotionAct => ({ do: "set", second, to })))],
    play: (state, act) => playMotion(motion, state, act),
    seenAs: (state) => JSON.stringify(state),
  });

export const solveCrowd = (crowd: Crowd) =>
  solve<CrowdState, CrowdAct>({
    tasks: crowd.tasks.length,
    start: (tasksDone) => ({ ...startCrowd(crowd), tasksDone }),
    actsFrom: (state) => [
      ...(crowd.looks ? (["all", "a", "b"] as const).map((at): CrowdAct => ({ do: "look", at })) : []),
      ...crowd.dials.flatMap(({ turns }) => dialPlaces(state, turns).map((to): CrowdAct => ({ do: "turn", dial: turns, to }))),
    ],
    play: (state, act) => playCrowd(crowd, state, act),
    seenAs: (state) => JSON.stringify(state),
  });

export const solveSheet = (sheet: Sheet) =>
  solve<SheetState, SheetAct>({
    tasks: sheet.tasks.length,
    start: (tasksDone) => ({ ...NEW_SHEET, tasksDone }),
    actsFrom: ({ isFlipped }) => [{ do: "flip" }, ...(isFlipped ? sheet.columns : sheet.rows).flatMap((_, row) => (isFlipped ? sheet.rows : sheet.columns).map((_, column): SheetAct => ({ do: "tap", cell: isFlipped ? [column, row] : [row, column] })))],
    play: (state, act) => playSheet(sheet, state, act),
    seenAs: (state) => JSON.stringify(state),
  });

const cluesActs = (board: CluesBoard, state: CluesState): CluesAct[] => [
  { do: "again" },
  ...cluesMovesNow(board, state).map((move): CluesAct => ({ do: "press", move: move.key })),
  ...dialsNow(board, state).flatMap(({ place }) => ([1, -1] as const).map((by): CluesAct => ({ do: "turn", dial: place, by }))),
  ...(board.spot ? range(board.x).flatMap((x) => range(board.y).map((y): CluesAct => ({ do: "drag", to: [x, y] }))) : []),
];
export const playCluesWhole = (board: CluesBoard, state: CluesState, act: CluesAct) => (act.do === "drag" ? playClues(board, playClues(board, state, act), { do: "drop" }) : playClues(board, state, act));
export const solveClues = (board: CluesBoard) =>
  solve<CluesState, CluesAct>({
    tasks: board.tasks.length,
    start: (tasksDone) => ({ ...startClues(board), tasksDone }),
    actsFrom: (state) => cluesActs(board, state),
    play: (state, act) => playCluesWhole(board, state, act),
    seenAs: ({ lines, spot, found }) => JSON.stringify([lines, spot, found]),
  });
