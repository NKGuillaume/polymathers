import type { Board, BoardGoal } from "@/lib/content/board";
import { samePoint, snapTo, tidy, type Point } from "@/lib/plane";

export type BoardState = {
  tips: Point[];
  added: Point[];
  amounts: number[];
  on: boolean[];
  limits: Point;
  painted: Point[];
  recipes: number[][];
  pressed: string[];
  moved: boolean;
  tasksDone: number;
};
export type BoardAct =
  | { do: "drag"; arrow: number; to: Point }
  | { do: "turn"; arrow: number; to: number }
  | { do: "switch"; arrow: number }
  | { do: "press"; move: string };

export const dot = ([a, b]: Point, [c, d]: Point) => a * c + b * d;
export const lengthOf = (point: Point) => Math.hypot(...point);
export const distance = ([a, b]: Point, [c, d]: Point) => Math.hypot(a - c, b - d);
export function cosine(a: Point, b: Point): number | null {
  const lengths = lengthOf(a) * lengthOf(b);
  return lengths === 0 ? null : Math.min(1, Math.max(-1, dot(a, b) / lengths));
}
const HALF_TURN = 180;
export function angle(a: Point, b: Point): number | null {
  const similarity = cosine(a, b);
  return similarity === null ? null : Math.round((Math.acos(similarity) * HALF_TURN) / Math.PI);
}
export const isOnLine = ([a, b]: Point, [c, d]: Point) => tidy(a * d - b * c) === 0;

export const isMix = (board: Board) => board.amounts !== undefined;
const amountsUsed = (state: BoardState) => state.amounts.map((amount, i) => (state.on[i] ? amount : 0));
export function mixSteps(state: BoardState): Point[] {
  const corners: Point[] = [[0, 0]];
  amountsUsed(state).forEach((amount, i) => {
    const [across, up] = corners[corners.length - 1];
    corners.push([tidy(across + amount * state.tips[i][0]), tidy(up + amount * state.tips[i][1])]);
  });
  return corners;
}
export const mixOf = (state: BoardState): Point => mixSteps(state).at(-1)!;
export const endOf = (board: Board, state: BoardState): Point => (isMix(board) ? mixOf(state) : state.tips[board.drag ?? 0]);

export function startBoard(board: Board): BoardState {
  const start: BoardState = {
    tips: board.arrows.map((arrow) => arrow.at),
    added: [],
    amounts: board.amounts?.start ?? [],
    on: board.arrows.map(() => true),
    limits: board.amounts?.limits ?? [0, 0],
    painted: [],
    recipes: [],
    pressed: [],
    moved: false,
    tasksDone: 0,
  };
  return board.paint ? { ...start, painted: [mixOf(start)] } : start;
}

function goalMet(goal: BoardGoal, board: Board, state: BoardState): boolean {
  const end = endOf(board, state);
  const other = state.tips[board.against ?? 0];
  return (
    (!goal.at || samePoint(end, goal.at)) &&
    (!goal.pressed || state.pressed.includes(goal.pressed)) &&
    (!goal.painted || state.painted.length >= goal.painted) &&
    (!goal.recipes || state.recipes.length >= goal.recipes) &&
    (!goal.off || state.on.filter((isOn) => !isOn).length === goal.off) &&
    (goal.dot === undefined || (lengthOf(end) > 0 && Math.sign(dot(end, other)) === { zero: 0, below: -1 }[goal.dot])) &&
    (!goal.along || (state.moved && !samePoint(end, goal.along) && dot(end, goal.along) > 0 && isOnLine(end, goal.along)))
  );
}

const include = <T>(list: T[], item: T, isSame: (a: T, b: T) => boolean) => (list.some((one) => isSame(one, item)) ? list : [...list, item]);
const sameAmounts = (a: number[], b: number[]) => a.join() === b.join();

export const movesNow = (board: Board, state: BoardState) => board.moves.filter((move) => (move.from ?? 0) <= state.tasksDone);

function changed(board: Board, state: BoardState, act: BoardAct): BoardState {
  const replace = <T>(list: T[], at: number, value: T) => list.map((one, i) => (i === at ? value : one));
  if (act.do === "drag") return { ...state, moved: true, added: [], tips: replace(state.tips, act.arrow, snapTo(board, act.to)) };
  if (act.do === "turn") {
    const [low, high] = state.limits;
    return { ...state, amounts: replace(state.amounts, act.arrow, Math.min(high, Math.max(low, act.to))) };
  }
  if (act.do === "switch") return { ...state, recipes: [], on: replace(state.on, act.arrow, !state.on[act.arrow]) };
  const move = movesNow(board, state).find((one) => one.key === act.move);
  if (!move) return state;
  const next = { ...state, pressed: [...state.pressed, move.key] };
  if (move.add) {
    const [across, up] = state.tips[board.drag ?? 0];
    return { ...next, added: [[across, up]], tips: replace(state.tips, board.drag ?? 0, [across + move.add[0], up + move.add[1]]) };
  }
  if (move.times !== undefined) {
    const [across, up] = state.tips[board.drag ?? 0];
    return { ...next, added: [], tips: replace(state.tips, board.drag ?? 0, [across * move.times + 0, up * move.times + 0]) };
  }
  if (move.swap) return { ...next, painted: [], recipes: [], tips: replace(state.tips, move.swap.arrow, move.swap.to) };
  const [low, high] = move.limits ?? state.limits;
  return { ...next, limits: [low, high], amounts: state.amounts.map((amount) => Math.min(high, Math.max(low, amount))) };
}

export function play(board: Board, before: BoardState, act: BoardAct): BoardState {
  const state = changed(board, before, act);
  if (state === before) return before;
  const end = endOf(board, state);
  const [star] = board.stars;
  const painted = board.paint ? include(state.painted, end, samePoint) : state.painted;
  const recipes = isMix(board) && star && samePoint(end, star.at) ? include(state.recipes, amountsUsed(state), sameAmounts) : state.recipes;
  const after = { ...state, painted, recipes };
  const task = board.tasks[after.tasksDone];
  if (!task || !goalMet(task.goal, board, after)) return after;
  return { ...after, tasksDone: after.tasksDone + 1, moved: false };
}

export const fits = (board: Board, move: Board["moves"][number], state: BoardState) => {
  const tip = state.tips[board.drag ?? 0];
  const to: Point = move.add ? [tip[0] + move.add[0], tip[1] + move.add[1]] : move.times !== undefined ? [tip[0] * move.times + 0, tip[1] * move.times + 0] : tip;
  return samePoint(snapTo(board, to), to);
};
