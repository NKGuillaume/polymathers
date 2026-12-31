import { z } from "zod";
import { bestLine, fitGoalProblems } from "@/lib/fit";
import { samePoint, snapTo } from "@/lib/plane";
import { PlaneSchema, PointSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
export const FIT_DRAGS = ["from", "to", "dot"] as const;
export type FitDrag = (typeof FIT_DRAGS)[number];
export const FIT_SHOWS = ["line", "misses", "total", "reads"] as const;
export type FitShows = (typeof FIT_SHOWS)[number];

const GoalSchema = z
  .strictObject({ from: z.number().optional(), to: z.number().optional(), height: z.number().optional(), totalAtMost: z.number().min(0).optional(), readsAtLeast: z.number().optional(), readsAtMost: z.number().optional() })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type FitGoal = z.infer<typeof GoalSchema>;

const DOTS_MAX = 6;
export const fitShape = {
  x: PlaneSchema.shape.x,
  y: PlaneSchema.shape.y,
  names: z.tuple([words, words]),
  dots: z.array(z.strictObject({ at: PointSchema, t: words.optional() })).min(2).max(DOTS_MAX),
  line: z.strictObject({ from: PointSchema, to: PointSchema }).optional(),
  drag: z.array(z.enum(FIT_DRAGS)).min(1).max(2),
  dot: z.number().int().min(0).optional(),
  readAt: z.number().int().optional(),
  shows: z.array(z.enum(FIT_SHOWS)).min(1).max(4),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const FitPartsSchema = z.strictObject(fitShape);
export type FitBoard = z.infer<typeof FitPartsSchema>;

export function fitProblems(board: FitBoard): string[] {
  const problems: string[] = [];
  const { dots, line, drag, dot, readAt, shows, tasks, x } = board;
  const movesLine = drag.includes("from") || drag.includes("to");
  if (movesLine && !line) problems.push("a line that is dragged needs its two ends (line)");
  if (drag.includes("dot") !== (dot !== undefined)) problems.push("dragging a dot needs its number (dot), and the other way around");
  if (dot !== undefined && dot >= dots.length) problems.push("dot names a dot that is not there");
  if (line && line.from[0] >= line.to[0]) problems.push("the line runs from left to right");
  if (!line && !bestLine(dots.map((one) => one.at))) problems.push("the dots stand above each other, so no best line exists");
  if ([...dots.map((one) => one.at), ...(line ? [line.from, line.to] : [])].some((point) => !samePoint(point, snapTo(board, point)))) problems.push("a dot or an end lies outside the picture or between its lines");
  if ((shows.includes("reads") || tasks.some(({ goal }) => (goal.readsAtLeast ?? goal.readsAtMost) !== undefined)) && readAt === undefined) problems.push("reading the line needs a place (readAt)");
  if (readAt !== undefined && (readAt < x[0] || readAt > x[1])) problems.push("the line is read outside the picture");
  if (new Set(drag).size !== drag.length) problems.push("a part is dragged once");
  if (dots.some((one, i) => one.t && i !== dot)) problems.push("only the dragged dot is called by its name");
  return problems.length ? problems : fitGoalProblems(board);
}
