import type { Draws } from "@/lib/content/draws";
import { spreadOf, withinGoal } from "@/lib/values";

export const MOST_DRAWS = 5000;
export const FEWEST_FOR_MIDDLE = 40;
const OUTER_SHARE = 0.025;
const PERCENT = 100;
const ROUNDING_SLACK = 1e-9;

export type Result = { at: number; low?: number; high?: number };
export type DrawsState = { luck: number; size: number; results: Result[]; lastPicked: number[]; tasksDone: number };
export type DrawsAct = { do: "draw"; times: number } | { do: "size"; to: number } | { do: "again" };

const LUCK_STEP = 0x6d2b79f5;
const WHOLE_32_BITS = 4294967296;
export function nextLuck(before: number): { luck: number; chance: number } {
  const luck = (before + LUCK_STEP) | 0;
  let mixed = Math.imul(luck ^ (luck >>> 15), 1 | luck);
  mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
  return { luck, chance: ((mixed ^ (mixed >>> 14)) >>> 0) / WHOLE_32_BITS };
}

const totalOf = (numbers: number[]) => numbers.reduce((sum, one) => sum + one, 0);
const meanOf = (numbers: number[]) => totalOf(numbers) / numbers.length;

export function truthOf({ from }: Draws): number | null {
  if (from.how === "shuffle") return null;
  const weights = totalOf(from.pool.map(([, weight]) => weight));
  return totalOf(from.pool.map(([value, weight]) => value * weight)) / weights;
}

function pickOne(pool: [number, number][], chance: number): number {
  let left = chance * totalOf(pool.map(([, weight]) => weight));
  for (const [value, weight] of pool) {
    if (left < weight) return value;
    left -= weight;
  }
  return pool[pool.length - 1][0];
}

function drawOnce({ from }: Draws, size: number, startLuck: number): { luck: number; result: Result; picked: number[] } {
  let luck = startLuck;
  const chance = () => {
    const next = nextLuck(luck);
    luck = next.luck;
    return next.chance;
  };
  if (from.how === "shuffle") {
    const mixed = [...from.a, ...from.b];
    for (let at = mixed.length - 1; at > 0; at--) {
      const other = Math.floor(chance() * (at + 1));
      [mixed[at], mixed[other]] = [mixed[other], mixed[at]];
    }
    const [groupA, groupB] = [mixed.slice(0, from.a.length), mixed.slice(from.a.length)];
    return { luck, picked: [meanOf(groupA), meanOf(groupB)], result: { at: meanOf(groupB) - meanOf(groupA) } };
  }
  const picked = Array.from({ length: size }, () => pickOne(from.pool, chance()));
  const mean = meanOf(picked);
  if (from.how === "sample") return { luck, picked, result: { at: from.result === "mean" ? mean : totalOf(picked) } };
  const reach = (from.reach * spreadOf(picked)) / Math.sqrt(size);
  return { luck, picked, result: { at: mean, low: mean - reach, high: mean + reach } };
}

const isAtLeast = (one: number, edge: number) => one >= edge - ROUNDING_SLACK;
export function isMarked(board: Draws, { at, low, high }: Result): boolean {
  if (low !== undefined && high !== undefined) {
    const truth = truthOf(board)!;
    return !(isAtLeast(truth, low) && isAtLeast(high, truth));
  }
  const { mark } = board;
  return !!mark && ((mark.from !== undefined && isAtLeast(at, mark.from)) || (mark.to !== undefined && isAtLeast(mark.to, at)));
}

export function readDraws(board: Draws, { results, size }: Pick<DrawsState, "results" | "size">) {
  const draws = results.length;
  const sorted = results.map(({ at }) => at).sort((a, b) => a - b);
  const markedCount = results.filter((result) => isMarked(board, result)).length;
  const leftOut = Math.floor(OUTER_SHARE * draws);
  return {
    draws,
    size,
    markedCount,
    marked: draws ? (markedCount / draws) * PERCENT : undefined,
    average: draws ? meanOf(sorted) : undefined,
    spread: draws > 1 ? spreadOf(sorted) : undefined,
    middle: draws >= FEWEST_FOR_MIDDLE ? ([sorted[leftOut], sorted[draws - 1 - leftOut]] as const) : null,
  };
}

export function columnsOf(board: Draws, results: Result[]): { at: number; count: number; marked: number }[] {
  const { axis: [low, high], bin } = board;
  const columns = Array.from({ length: Math.round((high - low) / bin) + 1 }, (_, i) => ({ at: low + i * bin, count: 0, marked: 0 }));
  for (const result of results) {
    const column = columns[Math.min(columns.length - 1, Math.max(0, Math.round((result.at - low) / bin)))];
    column.count++;
    if (isMarked(board, result)) column.marked++;
  }
  return columns;
}

export const sizesOf = ({ from }: Draws) => (from.how === "shuffle" ? [from.a.length + from.b.length] : from.sizes);
export const startDraws = (board: Draws): DrawsState => ({ luck: board.seed, size: sizesOf(board)[0], results: [], lastPicked: [], tasksDone: 0 });

function changed(board: Draws, state: DrawsState, act: DrawsAct): DrawsState {
  if (act.do === "again") return state.results.length ? { ...state, results: [], lastPicked: [] } : state;
  if (act.do === "size") return act.to === state.size || !sizesOf(board).includes(act.to) ? state : { ...state, size: act.to, results: [], lastPicked: [] };
  const times = Math.min(act.times, MOST_DRAWS - state.results.length);
  if (!(times > 0)) return state;
  const results = [...state.results];
  let { luck, lastPicked } = state;
  for (let done = 0; done < times; done++) {
    const one = drawOnce(board, state.size, luck);
    luck = one.luck;
    lastPicked = one.picked;
    results.push(one.result);
  }
  return { ...state, luck, lastPicked, results };
}

export function playDraws(board: Draws, before: DrawsState, act: DrawsAct): DrawsState {
  const state = changed(board, before, act);
  const task = board.tasks[state.tasksDone];
  if (state === before || act.do === "again" || !task || !withinGoal(readDraws(board, state), task.goal)) return state;
  return { ...state, tasksDone: state.tasksDone + 1 };
}

const MOST_PRESSES = 12;
function pressUntilMet(board: Draws, start: DrawsState, size: number, times: number): { acts: DrawsAct[]; state: DrawsState } | null {
  const acts: DrawsAct[] = [{ do: "size", to: size }];
  let state = playDraws(board, start, acts[0]);
  while (state.tasksDone === start.tasksDone && acts.length <= MOST_PRESSES) {
    acts.push({ do: "draw", times });
    state = playDraws(board, state, { do: "draw", times });
  }
  return state.tasksDone > start.tasksDone ? { acts, state } : null;
}

export function solveDraws(board: Draws): DrawsAct[][] | null {
  let state = startDraws(board);
  const ways: DrawsAct[][] = [];
  const choices = sizesOf(board).flatMap((size) => board.press.map(({ times }) => [size, times]));
  while (ways.length < board.tasks.length) {
    const way = choices.map(([size, times]) => pressUntilMet(board, state, size, times)).find((found) => found !== null);
    if (!way) return null;
    ways.push(way.acts);
    state = way.state;
  }
  return ways;
}

export function drawsGoalProblems(board: Draws): string[] {
  const problems: string[] = [];
  if (withinGoal(readDraws(board, startDraws(board)), board.tasks[0].goal)) problems.push("the first goal is met before the learner starts");
  if (!solveDraws(board)) problems.push("a goal asks for draws that the buttons don’t reach");
  return problems;
}
