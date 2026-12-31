import { cluesMovesNow, dialsNow, playClues, startClues, type CluesAct, type CluesState } from "@/lib/clues";
import type { CluesBoard } from "@/lib/content/clues";
import type { Point } from "@/lib/plane";

const MOST_STATES = 60_000;
const range = ([low, high]: Point) => Array.from({ length: high - low + 1 }, (_, i) => low + i);

function actsFrom(board: CluesBoard, state: CluesState): CluesAct[] {
  const drags = board.spot ? range(board.x).flatMap((x) => range(board.y).map((y): CluesAct => ({ do: "drag", to: [x, y] }))) : [];
  const turns = dialsNow(board, state).flatMap(({ place }) => ([1, -1] as const).map((by): CluesAct => ({ do: "turn", dial: place, by })));
  return [...cluesMovesNow(board, state).map((move): CluesAct => ({ do: "press", move: move.key })), ...turns, ...drags];
}
const seenAs = ({ lines, found }: CluesState) => JSON.stringify([lines, found]);

function nextTask(board: CluesBoard, from: CluesState): CluesAct[] | null {
  let layer = [{ state: from, acts: [] as CluesAct[] }];
  const seen = new Set([seenAs(from)]);
  while (layer.length && seen.size < MOST_STATES) {
    const next: typeof layer = [];
    for (const { state, acts } of layer)
      for (const act of actsFrom(board, state)) {
        const after = playClues(board, state, act);
        if (after.tasksDone > from.tasksDone) return [...acts, act];
        if (seen.has(seenAs(after))) continue;
        seen.add(seenAs(after));
        next.push({ state: after, acts: [...acts, act] });
      }
    layer = next;
  }
  return null;
}

export function solveClues(board: CluesBoard): CluesAct[][] | null {
  const steps: CluesAct[][] = [];
  let state = startClues(board);
  while (state.tasksDone < board.tasks.length) {
    const acts = nextTask(board, state);
    if (!acts) return null;
    state = acts.reduce((before, act) => playClues(board, before, act), state);
    steps.push(acts);
  }
  return steps;
}
