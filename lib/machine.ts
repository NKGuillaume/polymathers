import { machineFrom, type MachineBoard, type MachineDrag, type MachineGoal, type MachineMove } from "@/lib/content/machine";
import { after, areaOf, cornersOf, DOES_NOTHING, exact, send, SIZES, type Machine } from "@/lib/matrix";
import { samePoint, snapTo, type Point } from "@/lib/plane";

export type MachineState = { machine: Machine; earlier: { machine: Machine; isFlat: boolean }[]; arrow: Point; ran: string[]; isStuck: boolean; tasksDone: number };
export type MachineAct = { do: "drag"; part: MachineDrag; to: Point } | { do: "drop" } | { do: "press"; move: string } | { do: "again" };

export const startMachine = (board: MachineBoard): MachineState => ({ machine: machineFrom(board.start), earlier: [], arrow: board.arrow?.at ?? [0, 0], ran: [], isStuck: false, tasksDone: 0 });
export const wholeMachine = (board: MachineBoard, { machine }: MachineState) => (board.before ? after(machine, machineFrom(board.before)) : machine);
export const landing = (board: MachineBoard, state: MachineState) => send(wholeMachine(board, state), state.arrow);

const sameMachine = (a: Machine, b: Machine) => samePoint(a.columns[0], b.columns[0]) && samePoint(a.columns[1], b.columns[1]) && samePoint(a.shift, b.shift);
const isNowhere = (point: Point) => samePoint(point, [0, 0]);

function goalMet(goal: MachineGoal, board: MachineBoard, state: MachineState): boolean {
  const { machine, arrow, ran, isStuck } = state;
  const whole = wholeMachine(board, state);
  return (
    (!goal.first || samePoint(machine.columns[0], goal.first)) &&
    (!goal.second || samePoint(machine.columns[1], goal.second)) &&
    (!goal.middle || samePoint(machine.shift, goal.middle)) &&
    (!goal.arrow || samePoint(arrow, goal.arrow)) &&
    (!goal.lands || (!isNowhere(arrow) && samePoint(send(whole, arrow), goal.lands))) &&
    (goal.times === undefined || (!isNowhere(arrow) && samePoint(send(whole, arrow), [exact(goal.times * arrow[0]), exact(goal.times * arrow[1])]))) &&
    (goal.area === undefined || (areaOf(machine) === goal.area && !machine.columns.some(isNowhere))) &&
    (!goal.ran || ran.join() === goal.ran.join()) &&
    (!goal.isBack || sameMachine(whole, DOES_NOTHING)) &&
    (!goal.isStuck || isStuck)
  );
}

export const machineMovesNow = (board: MachineBoard, state: MachineState) => board.moves.filter((move) => (move.from ?? 0) <= state.tasksDone);

function pressed(state: MachineState, move: MachineMove): MachineState {
  if (!move.undo) {
    const change = machineFrom(move);
    const ranBefore = state.earlier.length ? state.ran : [];
    return { ...state, isStuck: false, earlier: [...state.earlier, { machine: state.machine, isFlat: areaOf(change) === 0 }], machine: after(change, state.machine), ran: [...ranBefore, move.key] };
  }
  const last = state.earlier.at(-1);
  if (!last) return state;
  if (last.isFlat) return { ...state, isStuck: true };
  return { ...state, machine: last.machine, earlier: state.earlier.slice(0, -1), ran: [...state.ran, move.key] };
}

function dragged(board: MachineBoard, state: MachineState, part: MachineDrag, to: Point): MachineState {
  if (!board.drag.includes(part)) return state;
  const spot = snapTo(board, to);
  const { columns, shift } = state.machine;
  const now = { ...state, ran: [], earlier: [], isStuck: false };
  if (part === "arrow") return { ...state, arrow: spot, isStuck: false };
  if (part === "middle") return { ...now, machine: { columns, shift: spot } };
  return { ...now, machine: { shift, columns: part === "first" ? [spot, columns[1]] : [columns[0], spot] } };
}

export function playMachine(board: MachineBoard, before: MachineState, act: MachineAct): MachineState {
  if (act.do === "again") return { ...startMachine(board), tasksDone: before.tasksDone };
  const move = act.do === "press" ? machineMovesNow(board, before).find((one) => one.key === act.move) : undefined;
  const state = act.do === "drag" ? dragged(board, before, act.part, act.to) : move ? pressed(before, move) : before;
  const task = board.tasks[state.tasksDone];
  const isStillMoving = act.do === "drag" || state === before && act.do !== "drop";
  if (isStillMoving || !task || !goalMet(task.goal, board, state)) return state;
  return { ...state, tasksDone: state.tasksDone + 1 };
}

export function staysInPicture(board: MachineBoard, state: MachineState, move: MachineMove): boolean {
  if (move.undo) return true;
  const next = after(after(machineFrom(move), state.machine), board.before ? machineFrom(board.before) : DOES_NOTHING);
  return cornersOf(next, ...SIZES[board.shape === "poster" ? "poster" : "square"]).every(([across, up]) => across >= board.x[0] && across <= board.x[1] && up >= board.y[0] && up <= board.y[1]);
}
