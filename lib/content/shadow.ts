import { z } from "zod";
import { shadowGoalProblems, onLine } from "@/lib/shadow";
import { samePoint, snapTo } from "@/lib/plane";
import { PlaneSchema, PointSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
export const SHADOW_DRAGS = ["foot", "dot", "line"] as const;
export type ShadowDrag = (typeof SHADOW_DRAGS)[number];
export const SHADOW_SHOWS = ["foot", "left", "square", "check", "split"] as const;
export type ShadowShows = (typeof SHADOW_SHOWS)[number];

const GoalSchema = z
  .strictObject({ foot: PointSchema.optional(), dot: PointSchema.optional(), line: PointSchema.optional(), lostAtMost: z.number().min(0).optional(), keptAtMost: z.number().min(0).optional() })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type ShadowGoal = z.infer<typeof GoalSchema>;

const DOTS_MAX = 6;
export const shadowShape = {
  x: PlaneSchema.shape.x,
  y: PlaneSchema.shape.y,
  names: PlaneSchema.shape.names,
  dots: z.array(z.strictObject({ at: PointSchema, t: words.optional() })).min(1).max(DOTS_MAX),
  line: PointSchema,
  drag: z.array(z.enum(SHADOW_DRAGS)).min(1).max(2),
  shows: z.array(z.enum(SHADOW_SHOWS)).min(1).max(4),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const ShadowPartsSchema = z.strictObject(shadowShape);
export type ShadowBoard = z.infer<typeof ShadowPartsSchema>;

export function shadowProblems(board: ShadowBoard): string[] {
  const problems: string[] = [];
  const { dots, line, drag, tasks, shows } = board;
  if (samePoint(line, [0, 0])) problems.push("a line needs a direction, so it can't point to [0, 0]");
  if ([line, ...dots.map((dot) => dot.at)].some((point) => !samePoint(point, snapTo(board, point)))) problems.push("a dot or the line lies outside the picture or between its lines");
  if (new Set(drag).size !== drag.length) problems.push("a part is dragged once");
  if (drag.includes("foot") && drag.length > 1) problems.push("a shadow moved by hand is the only thing that moves");
  if (dots.length > 1 && (drag.some((part) => part !== "line") || shows.some((one) => one !== "split"))) problems.push("with several dots, only the line moves and only the split is shown");
  if (tasks.some((task) => task.goal.line && samePoint(task.goal.line, [0, 0]))) problems.push("a goal line needs a direction");
  if (drag.includes("foot") && tasks.some((task) => task.goal.foot && !onLine(line, task.goal.foot))) problems.push("a goal puts the shadow beside the line");
  if (dots.length > 1 && dots.some((dot) => dot.t)) problems.push("only a single arrow shows its name");
  return problems.length ? problems : shadowGoalProblems(board);
}
