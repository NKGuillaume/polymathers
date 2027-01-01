import type { Motion, MotionGoal } from "@/lib/content/motion";
import { tidy, type Point } from "@/lib/plane";

export type MotionState = { points: number[]; isPlayed: boolean; tasksDone: number };
export type MotionAct = { do: "set"; second: number; to: number } | { do: "play" } | { do: "again" };

export const lastSecond = (points: number[]) => points.length - 1;
const slopes = (points: number[]) => points.slice(1).map((at, second) => at - points[second]);
export const change = (points: number[]) => points[lastSecond(points)] - points[0];
export const distanceRun = (positions: number[]) => slopes(positions).reduce((sum, velocity) => sum + Math.abs(velocity), 0);
export const averageSlope = (points: number[]) => change(points) / lastSecond(points);
export const averageSpeed = (positions: number[]) => distanceRun(positions) / lastSecond(positions);

const TENTHS = 10;
export const shownTime = (time: number) => Math.round(time * TENTHS) / TENTHS;

const secondRunning = (points: number[], time: number) => Math.min(lastSecond(points) - 1, Math.max(0, Math.floor(time)));
const partOf = (second: number, time: number) => Math.min(1, Math.max(0, time - second));
export const slopeAt = (points: number[], time: number) => slopes(points)[secondRunning(points, time)];
export function valueAt(points: number[], time: number): number {
  const second = secondRunning(points, time);
  return points[second] + partOf(second, time) * slopeAt(points, time);
}
export function movedBy(velocities: number[], time: number): number {
  const second = secondRunning(velocities, time);
  const part = partOf(second, time);
  const whole = velocities.slice(0, second).reduce((sum, velocity, i) => sum + (velocity + velocities[i + 1]) / 2, 0);
  return whole + part * (velocities[second] + valueAt(velocities, time)) / 2;
}

export const runnerAt = ({ of }: Motion, points: number[], time: number) =>
  of === "velocity" ? { position: movedBy(points, time), velocity: valueAt(points, time) } : { position: valueAt(points, time), velocity: slopeAt(points, time) };
export const trackOf = ({ of, y: [low, high], points }: Motion): Point => (of === "velocity" ? [low * lastSecond(points), high * lastSecond(points)] : [low, high]);

export const startMotion = ({ points }: Motion): MotionState => ({ points, isPlayed: false, tasksDone: 0 });

const goalMet = (goal: MotionGoal, { points, isPlayed }: MotionState) =>
  (!goal.at || goal.at.every(([second, at]) => points[second] === at)) &&
  (goal.slope === undefined || slopes(points).includes(goal.slope)) &&
  (goal.averageSlope === undefined || tidy(averageSlope(points)) === tidy(goal.averageSlope)) &&
  (goal.moved === undefined || movedBy(points, lastSecond(points)) === goal.moved) &&
  (!goal.isPlayed || isPlayed);

function changed({ y: [low, high], points: atStart }: Motion, state: MotionState, act: MotionAct): MotionState {
  if (act.do === "again") return { ...state, points: atStart, isPlayed: false };
  if (act.do === "play") return { ...state, isPlayed: true };
  const to = Math.min(high, Math.max(low, Math.round(act.to))) + 0;
  const canMove = act.second in state.points && Number.isFinite(to) && state.points[act.second] !== to;
  return canMove ? { ...state, isPlayed: false, points: state.points.with(act.second, to) } : state;
}

export function playMotion(motion: Motion, before: MotionState, act: MotionAct): MotionState {
  const state = changed(motion, before, act);
  const task = motion.tasks[state.tasksDone];
  if (state === before || act.do === "again" || !task || !goalMet(task.goal, state)) return state;
  return { ...state, tasksDone: state.tasksDone + 1 };
}
