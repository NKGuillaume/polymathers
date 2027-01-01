import { z } from "zod";
import { tidy } from "@/lib/plane";

const words = z.string().regex(/\S/, "must not be blank");
const FEWEST_POINTS = 3;
const MOST_POINTS = 7;
const TALLEST = 16;
const SHORTEST = 4;
const meters = z.number().int();
export const MOTION_OF = ["position", "velocity"] as const;

const GoalSchema = z
  .strictObject({
    at: z.array(z.tuple([z.number().int().min(0), meters])).min(1).optional(),
    slope: z.number().int().optional(),
    averageSlope: z.number().optional(),
    moved: z.number().optional(),
    isPlayed: z.literal(true).optional(),
  })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type MotionGoal = z.infer<typeof GoalSchema>;

export const motionShape = {
  of: z.enum(MOTION_OF).optional(),
  y: z.tuple([meters, meters]).refine(([low, high]) => low <= 0 && high >= 0 && high - low >= SHORTEST && high - low <= TALLEST, `the height must hold 0 and span ${SHORTEST} to ${TALLEST}`),
  points: z.array(meters).min(FEWEST_POINTS).max(MOST_POINTS),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const MotionPartsSchema = z.strictObject(motionShape);
export type Motion = z.infer<typeof MotionPartsSchema>;

export function motionProblems({ of, y: [low, high], points, tasks }: Motion): string[] {
  const problems: string[] = [];
  const isOutside = (at: number) => at < low || at > high;
  const seconds = points.length - 1;
  const mostRise = high - low;
  if (points.some(isOutside)) problems.push("a point starts outside the picture");
  for (const { goal } of tasks) {
    if (goal.at?.some(([second]) => second > seconds)) problems.push("a goal names a second that is not there");
    if (goal.at?.some(([, at]) => isOutside(at))) problems.push("a goal lies outside the picture");
    if (Math.abs(goal.slope ?? 0) > mostRise || Math.abs(goal.averageSlope ?? 0) * seconds > mostRise) problems.push("a goal is too steep for the picture");
    if (!Number.isInteger(tidy((goal.averageSlope ?? 0) * seconds))) problems.push("a goal asks for an average that never comes out of whole numbers");
    if (goal.moved !== undefined && of !== "velocity") problems.push("a goal asks how far the runner moved, and only a velocity picture works that out");
    if (goal.moved !== undefined && (goal.moved < low * seconds || goal.moved > high * seconds || !Number.isInteger(goal.moved * 2))) problems.push("a goal asks for a way the runner can never move");
  }
  return problems;
}
