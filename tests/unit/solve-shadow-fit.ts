import type { FitBoard } from "@/lib/content/fit";
import type { ShadowBoard } from "@/lib/content/shadow";
import { playFit, startFit, type FitAct } from "@/lib/fit";
import type { Point } from "@/lib/plane";
import { playShadow, startShadow, type ShadowAct } from "@/lib/shadow";

const MOST_ACTS_EACH = 3;
const range = ([low, high]: Point) => Array.from({ length: high - low + 1 }, (_, i) => low + i);
type Round = { tasksDone: number };

function solve<State extends Round, Act>(tasks: number, start: State, play: (state: State, act: Act) => State, acts: Act[]): Act[][] | null {
  const steps: Act[][] = [];
  let state = start;
  while (state.tasksDone < tasks) {
    let layer = [{ state, path: [] as Act[] }];
    const seen = new Set([JSON.stringify(state)]);
    let found: (typeof layer)[number] | undefined;
    for (let depth = 0; depth < MOST_ACTS_EACH && !found; depth++) {
      layer = layer.flatMap(({ state: from, path }) => acts.map((act) => ({ state: play(from, act), path: [...path, act] })));
      found = layer.find((one) => one.state.tasksDone > state.tasksDone);
      layer = layer.filter((one) => { const key = JSON.stringify(one.state); return !seen.has(key) && seen.add(key); });
    }
    if (!found) return null;
    steps.push(found.path);
    state = found.state;
  }
  return steps;
}

export function solveShadow(board: ShadowBoard): ShadowAct[][] | null {
  const spots = range(board.x).flatMap((x) => range(board.y).map((y): Point => [x, y]));
  const acts = board.drag.flatMap((part) => spots.map((to): ShadowAct => ({ do: "drag", part, to })));
  return solve(board.tasks.length, startShadow(board), (state, act) => playShadow(board, playShadow(board, state, act), { do: "drop" }), acts);
}
export function solveFit(board: FitBoard): FitAct[][] | null {
  const acts = board.drag.flatMap((part) => range(board.y).map((up): FitAct => ({ do: "drag", part, to: [0, up] })));
  return solve(board.tasks.length, startFit(board), (state, act) => playFit(board, playFit(board, state, act), { do: "drop" }), acts);
}
