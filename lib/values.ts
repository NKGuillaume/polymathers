import { tidy } from "@/lib/plane";
import type { Values, ValuesGoal, ValuesShows } from "@/lib/content/values";

const HIGH_SHARE = 0.9;
export type ValuesState = { values: number[]; tasksDone: number };
export type ValuesAct = { do: "move"; row: number; to: number } | { do: "again" };

const meanOf = (numbers: number[]) => numbers.reduce((sum, one) => sum + one, 0) / numbers.length;
export function spreadOf(numbers: number[]) {
  const mean = meanOf(numbers);
  return Math.sqrt(meanOf(numbers.map((one) => (one - mean) ** 2)));
}

export function readValues({ rows }: Pick<Values, "rows">, values: number[]): Record<ValuesShows, number> & { count: number } {
  const all = values.flatMap((value, row) => Array<number>(rows[row].times).fill(value)).sort((a, b) => a - b);
  const count = all.length;
  const spread = spreadOf(all);
  return {
    count,
    total: all.reduce((sum, one) => sum + one, 0),
    mean: meanOf(all),
    median: (all[Math.ceil(count / 2) - 1] + all[Math.floor(count / 2)]) / 2,
    spread,
    variance: spread ** 2,
    high: all[Math.ceil(HIGH_SHARE * count) - 1],
  };
}

const isWithin = (shown: unknown, [low, high]: [number, number]) => typeof shown === "number" && tidy(shown) >= low && tidy(shown) <= high;
export const withinGoal = (shown: Record<string, unknown>, goal: Record<string, [number, number] | undefined>) => Object.entries(goal).every(([name, range]) => !range || isWithin(shown[name], range));
export const valuesGoalMet = (board: Values, goal: ValuesGoal, values: number[]) => withinGoal(readValues(board, values), goal);

const startingValues = ({ rows }: Values) => rows.map((row) => row.value);
export const startValues = (board: Values): ValuesState => ({ values: startingValues(board), tasksDone: 0 });

function movedTo({ range: [low, high], step, rows }: Values, { values }: ValuesState, row: number, asked: number) {
  if (!rows[row] || rows[row].isFixed || !Number.isFinite(asked)) return values;
  const to = Math.min(high, Math.max(low, low + Math.round((asked - low) / step) * step));
  return values[row] === to ? values : values.map((value, at) => (at === row ? to : value));
}

export function playValues(board: Values, before: ValuesState, act: ValuesAct): ValuesState {
  if (act.do === "again") return { ...before, values: startingValues(board) };
  const values = movedTo(board, before, act.row, act.to);
  if (values === before.values) return before;
  const task = board.tasks[before.tasksDone];
  return { values, tasksDone: before.tasksDone + (task && valuesGoalMet(board, task.goal, values) ? 1 : 0) };
}

export function valuesGoalProblems(board: Values): string[] {
  const problems: string[] = [];
  if (board.tasks.some(({ goal, way }) => !valuesGoalMet(board, goal, way))) problems.push("the way given for a goal doesn’t reach it");
  if (valuesGoalMet(board, board.tasks[0].goal, startingValues(board))) problems.push("the first goal is met before the learner starts");
  if (board.tasks.some(({ way }, at) => at + 1 < board.tasks.length && valuesGoalMet(board, board.tasks[at + 1].goal, way))) problems.push("a goal is met by the way to the one before");
  return problems;
}
