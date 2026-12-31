import type { FitBoard, FitDrag, FitGoal } from "@/lib/content/fit";
import { goalProblems } from "@/lib/goals";
import { snapTo, tidy, type Point } from "@/lib/plane";

export type Line = { slope: number; start: number };
export type FitState = { dots: Point[]; from: number; to: number; tasksDone: number };
export type FitAct = { do: "drag"; part: FitDrag; to: Point } | { do: "drop" } | { do: "again" };

export function bestLine(points: Point[]): Line | null {
  const mean = (values: number[]) => values.reduce((total, one) => total + one, 0) / values.length;
  const middle: Point = [mean(points.map(([across]) => across)), mean(points.map(([, up]) => up))];
  const spread = points.reduce((total, [across]) => total + (across - middle[0]) ** 2, 0);
  if (!spread) return null;
  const slope = points.reduce((total, [across, up]) => total + (across - middle[0]) * (up - middle[1]), 0) / spread;
  return { slope, start: middle[1] - slope * middle[0] };
}

export const startFit = (board: FitBoard): FitState => ({ dots: board.dots.map((one) => one.at), from: board.line?.from[1] ?? 0, to: board.line?.to[1] ?? 0, tasksDone: 0 });
export function lineOf(board: FitBoard, state: FitState): Line {
  if (!board.line) return bestLine(state.dots)!;
  const [left, right] = [board.line.from[0], board.line.to[0]];
  const slope = (state.to - state.from) / (right - left);
  return { slope, start: state.from - slope * left };
}
export const readLine = ({ slope, start }: Line, across: number) => slope * across + start;

export function readFit(board: FitBoard, state: FitState) {
  const line = lineOf(board, state);
  const misses = state.dots.map(([across, up]) => up - readLine(line, across));
  return { line, misses, total: tidy(misses.reduce((sum, miss) => sum + miss * miss, 0)), reads: tidy(readLine(line, board.readAt ?? 0)) };
}

function goalMet(goal: FitGoal, board: FitBoard, state: FitState): boolean {
  const { total, reads } = readFit(board, state);
  return (
    (goal.from === undefined || state.from === goal.from) &&
    (goal.to === undefined || state.to === goal.to) &&
    (goal.height === undefined || state.dots[board.dot ?? 0][1] === goal.height) &&
    (goal.totalAtMost === undefined || total <= goal.totalAtMost) &&
    (goal.readsAtLeast === undefined || reads >= goal.readsAtLeast) &&
    (goal.readsAtMost === undefined || reads <= goal.readsAtMost)
  );
}

function dragged(board: FitBoard, state: FitState, part: FitDrag, to: Point): FitState {
  if (!board.drag.includes(part)) return state;
  const [, height] = snapTo(board, to);
  if (part !== "dot") return { ...state, [part]: height };
  return { ...state, dots: state.dots.map((point, i): Point => (i === board.dot ? [point[0], height] : point)) };
}

export function fitGoalProblems(board: FitBoard): string[] {
  const start = startFit(board);
  const heights = Array.from({ length: board.y[1] - board.y[0] + 1 }, (_, i): Point => [0, board.y[0] + i]);
  const reachable = board.drag.reduce((from, part) => from.flatMap((state) => heights.map((to) => dragged(board, state, part, to))), [start]);
  return goalProblems(board.tasks.map((task) => task.goal), start, reachable, (goal, state) => goalMet(goal, board, state));
}

export function playFit(board: FitBoard, before: FitState, act: FitAct): FitState {
  if (act.do === "again") return { ...startFit(board), tasksDone: before.tasksDone };
  if (act.do === "drag") return dragged(board, before, act.part, act.to);
  const task = board.tasks[before.tasksDone];
  return task && goalMet(task.goal, board, before) ? { ...before, tasksDone: before.tasksDone + 1 } : before;
}
