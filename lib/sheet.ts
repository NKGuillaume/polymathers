import type { Cell, Sheet } from "@/lib/content/sheet";

export type SheetState = { isFlipped: boolean; cell: Cell | null; tasksDone: number };
export type SheetAct = { do: "tap"; cell: Cell } | { do: "flip" };
export const NEW_SHEET: SheetState = { isFlipped: false, cell: null, tasksDone: 0 };

export function playSheet({ tasks }: Sheet, before: SheetState, act: SheetAct): SheetState {
  const state = act.do === "flip" ? { ...before, isFlipped: !before.isFlipped, cell: null } : { ...before, cell: act.cell };
  const goal = tasks[state.tasksDone]?.goal;
  const isMet = goal && state.isFlipped === goal.isFlipped && state.cell?.join() === goal.cell.join();
  return isMet ? { ...state, tasksDone: state.tasksDone + 1 } : state;
}
