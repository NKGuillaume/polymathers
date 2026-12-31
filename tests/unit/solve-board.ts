import { movesNow, play, startBoard, type BoardAct, type BoardState } from "@/lib/board";
import type { Board } from "@/lib/content/board";
import { snapTo, type Point } from "@/lib/plane";

const MOST_STATES = 60_000;
const range = ([low, high]: Point) => Array.from({ length: high - low + 1 }, (_, i) => low + i);

function actsFrom(board: Board, state: BoardState): BoardAct[] {
  const drags = board.drag === undefined ? [] : range(board.x).flatMap((x) => range(board.y).map((y): BoardAct => ({ do: "drag", arrow: board.drag!, to: snapTo(board, [x, y]) })));
  const turns = state.amounts.flatMap((_, arrow) => (state.on[arrow] ? range(state.limits).map((to): BoardAct => ({ do: "turn", arrow, to })) : []));
  const switches = board.switches !== undefined && state.tasksDone >= board.switches ? state.on.map((_, arrow): BoardAct => ({ do: "switch", arrow })) : [];
  return [...movesNow(board, state).map((move): BoardAct => ({ do: "press", move: move.key })), ...switches, ...turns, ...drags];
}
const seenAs = ({ tips, amounts, on, limits, painted, recipes, pressed }: BoardState) => JSON.stringify([tips, amounts, on, limits, painted.length, recipes.length, [...new Set(pressed)]]);

function nextTask(board: Board, from: BoardState): BoardAct[] | null {
  let layer = [{ state: from, acts: [] as BoardAct[] }];
  const seen = new Set([seenAs(from)]);
  while (layer.length && seen.size < MOST_STATES) {
    const next: typeof layer = [];
    for (const { state, acts } of layer)
      for (const act of actsFrom(board, state)) {
        const after = play(board, state, act);
        if (after.tasksDone > from.tasksDone) return [...acts, act];
        if (seen.has(seenAs(after))) continue;
        seen.add(seenAs(after));
        next.push({ state: after, acts: [...acts, act] });
      }
    layer = next;
  }
  return null;
}

export function solveBoard(board: Board): BoardAct[][] | null {
  const steps: BoardAct[][] = [];
  let state = startBoard(board);
  while (state.tasksDone < board.tasks.length) {
    const acts = nextTask(board, state);
    if (!acts) return null;
    state = acts.reduce((before, act) => play(board, before, act), state);
    steps.push(acts);
  }
  return steps;
}
