import { z } from "zod";
import { drawsGoalProblems } from "@/lib/draws";

const words = z.string().regex(/\S/, "must not be blank");
export const DRAWS_SHOWS = ["last", "draws", "marked", "middle", "average", "spread"] as const;
export type DrawsShows = (typeof DRAWS_SHOWS)[number];

const fromTo = z.tuple([z.number(), z.number()]).refine(([low, high]) => low <= high, "a range runs from low to high");
const GoalSchema = z
  .strictObject({ draws: fromTo.optional(), size: fromTo.optional(), marked: fromTo.optional(), spread: fromTo.optional() })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type DrawsGoal = z.infer<typeof GoalSchema>;

const poolOf = z.array(z.tuple([z.number(), z.number().positive()])).min(2).max(12);
const sizes = z.array(z.number().int().min(1).max(1000)).min(1).max(4);
const MOST_BINS = 41;
const MOST_AT_ONCE = 500;
export const drawsShape = {
  from: z.discriminatedUnion("how", [
    z.strictObject({ how: z.literal("sample"), pool: poolOf, result: z.enum(["mean", "total"]), sizes }),
    z.strictObject({ how: z.literal("ranges"), pool: poolOf, reach: z.number().positive(), sizes }),
    z.strictObject({ how: z.literal("shuffle"), a: z.array(z.number()).min(2).max(40), b: z.array(z.number()).min(2).max(40) }),
  ]),
  seed: z.number().int().min(1),
  sizeName: words.optional(),
  press: z.array(z.strictObject({ times: z.number().int().min(1).max(MOST_AT_ONCE), t: words })).min(1).max(3),
  axis: z.tuple([z.number(), z.number()]).refine(([low, high]) => low < high, "the axis must rise"),
  bin: z.number().positive(),
  unit: words.optional(),
  mark: z.strictObject({ from: z.number().optional(), to: z.number().optional() }).refine((mark) => mark.from !== undefined || mark.to !== undefined, "mark needs an edge").optional(),
  line: z.strictObject({ at: z.number(), t: words }).optional(),
  shows: z.array(z.strictObject({ value: z.enum(DRAWS_SHOWS), t: words })).min(1).max(4),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const DrawsPartsSchema = z.strictObject(drawsShape);
export type Draws = z.infer<typeof DrawsPartsSchema>;

export function drawsProblems(board: Draws): string[] {
  const problems: string[] = [];
  const { from, axis: [low, high], bin, mark, line, shows, sizeName, tasks } = board;
  if ((high - low) / bin + 1 > MOST_BINS) problems.push(`more than ${MOST_BINS} columns don’t fit on a phone: use a wider bin`);
  if (from.how !== "shuffle" && from.sizes.length > 1 && !sizeName) problems.push("buttons for the size need a name (sizeName)");
  if (from.how === "ranges" && mark) problems.push("a range that misses is marked by itself: leave mark out");
  if (from.how !== "ranges" && shows.some(({ value }) => value === "marked") && !mark) problems.push("counting the marked results needs a mark");
  if (line && (line.at < low || line.at > high)) problems.push("the line lies outside the axis");
  if (tasks.some(({ goal }) => goal.size) && from.how === "shuffle") problems.push("a shuffle has no size");
  return problems.length ? problems : drawsGoalProblems(board);
}
