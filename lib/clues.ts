import type { ClueDial, ClueGoal, ClueMove, CluesBoard } from "@/lib/content/clues";
import { exact } from "@/lib/matrix";
import { acrossPicture, samePoint, snapTo, tidy, type Point } from "@/lib/plane";

export type Line = { x: number; y: number; is: number };
export const LINE_PARTS = ["x", "y", "is"] as const;
export type LinePart = (typeof LINE_PARTS)[number];
export type Answers = "none" | "one" | "many";

const NEAR = 1e-6;
const MOST_SHOWN = 99;
const isZero = (n: number) => Math.abs(n) < NEAR;
const cross = (a: Line, b: Line) => a.x * b.y - a.y * b.x;
export const isEmpty = ({ x, y }: Line) => isZero(x) && isZero(y);

export const givenBy = (line: Line, [across, up]: Point) => tidy(line.x * across + line.y * up);
export const isOn = (line: Line, point: Point) => isZero(line.x * point[0] + line.y * point[1] - line.is);

export function crossingOf(a: Line, b: Line): Point | null {
  const area = cross(a, b);
  return isZero(area) ? null : [(a.is * b.y - a.y * b.is) / area, (a.x * b.is - a.is * b.x) / area];
}

export function rankOf(lines: Line[]): number {
  const [first, ...others] = lines.filter((line) => !isEmpty(line));
  if (!first) return 0;
  return others.some((other) => !isZero(cross(first, other))) ? 2 : 1;
}

export function answersOf(lines: Line[]): Answers {
  if (lines.some((line) => isEmpty(line) && !isZero(line.is))) return "none";
  const [first, ...others] = lines.filter((line) => !isEmpty(line));
  if (!first) return "many";
  const crossing = others.map((other) => crossingOf(first, other)).find((point) => point !== null);
  if (crossing) return lines.every((line) => isOn(line, crossing)) ? "one" : "none";
  const spot: Point = isZero(first.x) ? [0, first.is / first.y] : [first.is / first.x, 0];
  return others.every((other) => isOn(other, spot)) ? "many" : "none";
}

export type CluesState = { lines: Line[]; spot: Point; found: Point[]; tasksDone: number };
export type CluesAct = { do: "drag"; to: Point } | { do: "drop" } | { do: "turn"; dial: number; by: 1 | -1 } | { do: "press"; move: string } | { do: "again" };

const NOWHERE: Point = [0, 0];
export const startClues = (board: CluesBoard): CluesState => ({ lines: board.clues.map(({ x, y, is }) => ({ x, y, is })), spot: board.spot?.at ?? NOWHERE, found: [], tasksDone: 0 });
const isShown = (board: CluesBoard, clue: number, tasksDone: number) => (board.clues[clue].from ?? 0) <= tasksDone;
export const cluesNow = (board: CluesBoard, { lines, tasksDone }: CluesState) => board.clues.flatMap((clue, i) => (isShown(board, i, tasksDone) ? [{ t: clue.t, line: lines[i], place: i }] : []));
export const cluesMovesNow = (board: CluesBoard, { tasksDone }: CluesState) => board.moves.filter((move) => (move.from ?? 0) <= tasksDone);
export const dialsNow = (board: CluesBoard, { tasksDone }: CluesState) => board.dials.flatMap((dial, i) => ((dial.from ?? 0) <= tasksDone && isShown(board, dial.clue, tasksDone) ? [{ ...dial, place: i }] : []));

function goalMet(goal: ClueGoal, board: CluesBoard, state: CluesState): boolean {
  const lines = cluesNow(board, state).map((clue) => clue.line);
  const { fits, found, answers, line } = goal;
  return (
    (!fits || lines.every((one) => isOn(one, state.spot))) &&
    (!found || state.found.length >= found) &&
    (!answers || answersOf(lines) === answers) &&
    (!line || LINE_PARTS.every((part) => line[part] === undefined || isZero(state.lines[line.clue][part] - line[part])))
  );
}

function dropped(board: CluesBoard, state: CluesState): CluesState {
  const { spot, found } = state;
  const isNew = cluesNow(board, state).every(({ line }) => isOn(line, spot)) && !found.some((earlier) => samePoint(earlier, spot));
  return isNew ? { ...state, found: [...found, spot] } : state;
}
const withLine = (state: CluesState, clue: number, line: Line): CluesState => ({ ...state, found: [], lines: state.lines.map((one, i) => (i === clue ? line : one)) });

function stepped({ lines }: CluesState, move: ClueMove): Line {
  const [changed, other] = [lines[move.clue], lines[move.add?.clue ?? move.clue]];
  const next = (part: LinePart) => exact((move.by ?? 1) * changed[part] + (move.add ? move.add.times * other[part] : 0));
  return { x: next("x"), y: next("y"), is: next("is") };
}
export function staysReadable(board: CluesBoard, state: CluesState, move: ClueMove): boolean {
  const line = stepped(state, move);
  return LINE_PARTS.every((part) => Math.abs(line[part]) <= MOST_SHOWN) && (isEmpty(line) || acrossPicture(board, line) !== null);
}
export function canTurn({ lines }: CluesState, { clue, part, limits: [low, high] }: ClueDial, by: 1 | -1): boolean {
  const next = lines[clue][part] + by;
  return by > 0 ? next <= high : next >= low;
}

function acted(board: CluesBoard, state: CluesState, act: CluesAct): CluesState {
  if (act.do === "drag") return board.spot ? { ...state, spot: snapTo(board, act.to) } : state;
  if (act.do === "drop") return board.spot ? dropped(board, state) : state;
  if (act.do === "turn") {
    const dial = dialsNow(board, state).find((one) => one.place === act.dial);
    if (!dial || !canTurn(state, dial, act.by)) return state;
    const line = state.lines[dial.clue];
    const next = line[dial.part] + act.by;
    const turned = withLine(state, dial.clue, { ...line, [dial.part]: next });
    return dial.also ? withLine(turned, dial.also.clue, { ...turned.lines[dial.also.clue], [dial.also.part]: next }) : turned;
  }
  const move = act.do === "press" ? cluesMovesNow(board, state).find((one) => one.key === act.move) : undefined;
  return move && staysReadable(board, state, move) ? withLine(state, move.clue, stepped(state, move)) : state;
}

export function withTasksDone(board: CluesBoard, state: CluesState): CluesState {
  const task = board.tasks[state.tasksDone];
  if (!task || !goalMet(task.goal, board, state)) return state;
  return withTasksDone(board, { ...state, found: [], tasksDone: state.tasksDone + 1 });
}

export function playClues(board: CluesBoard, before: CluesState, act: CluesAct): CluesState {
  if (act.do === "again") return { ...startClues(board), tasksDone: before.tasksDone };
  const state = acted(board, before, act);
  const isStillMoving = act.do === "drag" || (state === before && act.do !== "drop");
  return isStillMoving ? state : withTasksDone(board, state);
}
