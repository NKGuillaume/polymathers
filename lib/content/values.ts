import { z } from "zod";
import { valuesGoalProblems } from "@/lib/values";

const words = z.string().regex(/\S/, "must not be blank");
export const VALUES_SHOWS = ["mean", "median", "spread", "variance", "total", "high"] as const;
export type ValuesShows = (typeof VALUES_SHOWS)[number];
export const VALUES_LINES = ["mean", "median", "band"] as const;
export type ValuesLine = (typeof VALUES_LINES)[number];

const fromTo = z.tuple([z.number(), z.number()]).refine(([low, high]) => low <= high, "a range runs from low to high");
const GoalSchema = z
  .strictObject({ mean: fromTo.optional(), median: fromTo.optional(), spread: fromTo.optional(), variance: fromTo.optional(), total: fromTo.optional(), high: fromTo.optional() })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type ValuesGoal = z.infer<typeof GoalSchema>;

const LONGEST_ROW_NAME = 22;
const MOST_ROWS = 7;
const MOST_TIMES = 100;
export const valuesShape = {
  range: z.tuple([z.number().int(), z.number().int()]).refine(([low, high]) => low < high, "the range must rise"),
  step: z.number().int().min(1).default(1),
  unit: words.optional(),
  rows: z.array(z.strictObject({ t: words.max(LONGEST_ROW_NAME), value: z.number().int(), times: z.number().int().min(1).max(MOST_TIMES).default(1), isFixed: z.literal(true).optional() })).min(2).max(MOST_ROWS),
  lines: z.array(z.enum(VALUES_LINES)).max(3),
  shows: z.array(z.strictObject({ value: z.enum(VALUES_SHOWS), t: words })).min(1).max(4),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, way: z.array(z.number().int()), done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const ValuesPartsSchema = z.strictObject(valuesShape);
export type Values = z.infer<typeof ValuesPartsSchema>;

export function valuesProblems(board: Values): string[] {
  const problems: string[] = [];
  const { range: [low, high], step, rows, tasks } = board;
  const fits = (value: number) => value >= low && value <= high && (value - low) % step === 0;
  if (!rows.every((row) => fits(row.value))) problems.push("a row starts outside the range or between its steps");
  if (new Set(rows.map((row) => row.t)).size !== rows.length) problems.push("two rows share a name");
  if (rows.every((row) => row.isFixed)) problems.push("nothing can be moved");
  if (tasks.some(({ way }) => way.length !== rows.length || !way.every(fits) || way.some((value, at) => rows[at].isFixed && value !== rows[at].value))) problems.push("a way to a goal needs one value for each row that the learner can reach");
  return problems.length ? problems : valuesGoalProblems(board);
}
