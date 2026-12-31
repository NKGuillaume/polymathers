import { z } from "zod";
import { samePoint, snapTo } from "@/lib/plane";
import { PlaneSchema, PointSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
const count = z.number().int().min(1);
export const BOARD_SHOWS = ["list", "mix", "products", "angle", "distance", "cosine", "recipes"] as const;
export type BoardShows = (typeof BOARD_SHOWS)[number];

const GoalSchema = z
  .strictObject({
    at: PointSchema.optional(),
    pressed: words.optional(),
    painted: count.optional(),
    recipes: count.optional(),
    off: count.optional(),
    dot: z.enum(["zero", "below"]).optional(),
    along: PointSchema.optional(),
  })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type BoardGoal = z.infer<typeof GoalSchema>;

const MoveSchema = z
  .strictObject({
    key: words,
    t: words,
    from: z.number().int().min(0).optional(),
    add: PointSchema.optional(),
    times: z.number().optional(),
    swap: z.strictObject({ arrow: z.number().int().min(0), to: PointSchema }).optional(),
    limits: PointSchema.optional(),
  })
  .refine((move) => [move.add, move.times, move.swap, move.limits].filter((change) => change !== undefined).length === 1, "a move changes exactly one thing");

export const boardShape = {
  ...PlaneSchema.shape,
  machine: z.undefined().optional(),
  lines: z.undefined().optional(),
  drag: z.number().int().min(0).optional(),
  against: z.number().int().min(0).optional(),
  amounts: z.strictObject({ limits: PointSchema, start: z.array(z.number()).min(1).max(3) }).optional(),
  switches: z.number().int().min(0).optional(),
  paint: z.boolean().optional(),
  shows: z.array(z.enum(BOARD_SHOWS)).min(1).max(4),
  moves: z.array(MoveSchema).max(3).default([]),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const BoardPartsSchema = z.strictObject(boardShape);
export type Board = z.infer<typeof BoardPartsSchema>;

const NEEDS_OTHER: readonly BoardShows[] = ["products", "angle", "distance", "cosine"];
const NEEDS_AMOUNTS: readonly BoardShows[] = ["mix", "recipes"];

export function boardProblems(board: Board): string[] {
  const problems: string[] = [];
  const has = (arrow: number | undefined) => arrow === undefined || arrow < board.arrows.length;
  const moves = new Set(board.moves.map((move) => move.key));
  if (!board.arrows.length) problems.push("a board needs an arrow");
  if ((board.drag === undefined) === (board.amounts === undefined)) problems.push("a board is either dragged (drag) or mixed (amounts)");
  if (!has(board.drag) || !has(board.against) || board.moves.some((move) => !has(move.swap?.arrow))) problems.push("a board names an arrow that is not there");
  if (board.amounts && board.amounts.start.length !== board.arrows.length) problems.push("amounts needs one start for each arrow");
  if (board.amounts && board.amounts.start.some((amount) => amount < board.amounts!.limits[0] || amount > board.amounts!.limits[1])) problems.push("an amount starts outside its limits");
  if (board.moves.some((move) => move.swap && !samePoint(move.swap.to, snapTo(board, move.swap.to)))) problems.push("a swapped arrow lies outside the picture or between its lines");
  if (board.shows.some((one) => NEEDS_OTHER.includes(one)) && (board.against === undefined || board.against === board.drag)) problems.push("products, angle, distance and cosine need another arrow (against)");
  if (board.shows.some((one) => NEEDS_AMOUNTS.includes(one)) && !board.amounts) problems.push("mix and recipes need amounts");
  if (moves.size !== board.moves.length) problems.push("two moves share a key");
  if (board.tasks.some((task) => task.goal.pressed && !moves.has(task.goal.pressed))) problems.push("a goal waits for a move that is not there");
  if (board.tasks.some((task) => task.goal.recipes) && !board.stars.length) problems.push("recipes are counted at the first star, and there is none");
  if (board.tasks.some((task) => task.goal.dot) && board.against === undefined) problems.push("a dot goal needs another arrow (against)");
  if (board.tasks.some((task) => task.goal.painted) && !board.paint) problems.push("a painted goal needs paint");
  if (board.tasks.some((task) => task.goal.off) && board.switches === undefined) problems.push("an off goal needs switches");
  return problems;
}
