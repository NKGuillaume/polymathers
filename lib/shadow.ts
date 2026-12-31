import type { ShadowBoard, ShadowDrag, ShadowGoal } from "@/lib/content/shadow";
import { goalProblems } from "@/lib/goals";
import { samePoint, snapTo, spotsIn, tidy, type Point } from "@/lib/plane";

export type ShadowState = { dots: Point[]; line: Point; steps: number; tasksDone: number };
export type ShadowAct = { do: "drag"; part: ShadowDrag; to: Point } | { do: "step"; toward: Point } | { do: "drop" } | { do: "again" };

const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const times = (n: number, [across, up]: Point): Point => [n * across + 0, n * up + 0];
const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const CLOSE = 1e-9;
export const onLine = (line: Point, point: Point) => Math.abs(line[0] * point[1] - line[1] * point[0]) < CLOSE;

const isByHand = (board: ShadowBoard) => board.drag.includes("foot");
export const startShadow = (board: ShadowBoard): ShadowState => ({ dots: board.dots.map((one) => one.at), line: board.line, steps: 0, tasksDone: 0 });

export const shadowOn = (line: Point, point: Point): Point => times(dot(point, line) / dot(line, line), line);
export const footOf = (board: ShadowBoard, state: ShadowState, i = 0): Point => (isByHand(board) ? times(state.steps, state.line) : shadowOn(state.line, state.dots[i]));

export function readShadow(board: ShadowBoard, state: ShadowState) {
  const feet = state.dots.map((_, i) => footOf(board, state, i));
  const left = state.dots.map((point, i) => minus(point, feet[i]));
  const sum = (arrows: Point[]) => tidy(arrows.reduce((total, arrow) => total + dot(arrow, arrow), 0));
  return { feet, left, kept: sum(feet), lost: sum(left), check: tidy(dot(left[0], state.line)) };
}

function goalMet(goal: ShadowGoal, board: ShadowBoard, state: ShadowState): boolean {
  const { feet, kept, lost } = readShadow(board, state);
  const tidied = feet[0].map(tidy) as Point;
  return (
    (!goal.foot || (samePoint(tidied, goal.foot) && !samePoint(state.dots[0], goal.foot))) &&
    (!goal.dot || samePoint(state.dots[0], goal.dot)) &&
    (!goal.line || onLine(goal.line, state.line)) &&
    (goal.lostAtMost === undefined || lost <= goal.lostAtMost) &&
    (goal.keptAtMost === undefined || kept <= goal.keptAtMost)
  );
}

const isInside = ({ x, y }: ShadowBoard, [across, up]: Point) => across >= x[0] && across <= x[1] && up >= y[0] && up <= y[1];

function changed(board: ShadowBoard, state: ShadowState, act: Exclude<ShadowAct, { do: "again" | "drop" }>): ShadowState {
  const part = act.do === "step" ? "foot" : act.part;
  if (!board.drag.includes(part)) return state;
  if (part === "foot") {
    let steps = act.do === "step" ? state.steps + Math.sign(dot(minus(act.toward, times(state.steps, state.line)), state.line)) : Math.round(dot(act.to, state.line) / dot(state.line, state.line)) + 0;
    while (!isInside(board, times(steps, state.line))) steps -= Math.sign(steps);
    return { ...state, steps };
  }
  const spot = snapTo(board, (act as { to: Point }).to);
  if (part === "dot") return { ...state, dots: [spot, ...state.dots.slice(1)] };
  return samePoint(spot, [0, 0]) ? state : { ...state, line: spot };
}

export function shadowGoalProblems(board: ShadowBoard): string[] {
  const start = startShadow(board);
  const spots = spotsIn(board);
  const reachable = board.drag.reduce((from, part) => from.flatMap((state) => spots.map((to) => changed(board, state, { do: "drag", part, to }))), [start]);
  return goalProblems(board.tasks.map((task) => task.goal), start, reachable, (goal, state) => goalMet(goal, board, state));
}

export function playShadow(board: ShadowBoard, before: ShadowState, act: ShadowAct): ShadowState {
  if (act.do === "again") return { ...startShadow(board), tasksDone: before.tasksDone };
  if (act.do !== "drop") return changed(board, before, act);
  const task = board.tasks[before.tasksDone];
  return task && goalMet(task.goal, board, before) ? { ...before, tasksDone: before.tasksDone + 1 } : before;
}
