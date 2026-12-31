import { z } from "zod";
import { areaOf, DOES_NOTHING, type Machine } from "@/lib/matrix";
import { samePoint, snapTo } from "@/lib/plane";
import { ColumnsSchema, PlaneSchema, PointSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
export const MACHINE_DRAGS = ["first", "second", "middle", "arrow"] as const;
export type MachineDrag = (typeof MACHINE_DRAGS)[number];
export const MACHINE_SHOWS = ["matrix", "area", "lands"] as const;
export type MachineShows = (typeof MACHINE_SHOWS)[number];

const GoalSchema = z
  .strictObject({
    first: PointSchema.optional(),
    second: PointSchema.optional(),
    middle: PointSchema.optional(),
    arrow: PointSchema.optional(),
    lands: PointSchema.optional(),
    area: z.number().optional(),
    times: z.number().optional(),
    ran: z.array(words).min(1).optional(),
    isBack: z.literal(true).optional(),
    isStuck: z.literal(true).optional(),
  })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type MachineGoal = z.infer<typeof GoalSchema>;

const MoveSchema = z
  .strictObject({ key: words, t: words, from: z.number().int().min(0).optional(), columns: ColumnsSchema.optional(), shift: PointSchema.optional(), undo: z.literal(true).optional() })
  .refine((move) => (move.undo ? !move.columns && !move.shift : move.columns || move.shift), "a move either runs a machine (columns, shift) or undoes the last one");
export type MachineMove = z.infer<typeof MoveSchema>;

export const machineShape = {
  x: PlaneSchema.shape.x,
  y: PlaneSchema.shape.y,
  names: PlaneSchema.shape.names,
  stars: PlaneSchema.shape.stars,
  shape: z.enum(["poster", "square", "none"]).default("none"),
  start: z.strictObject({ columns: ColumnsSchema.optional(), shift: PointSchema.optional() }).optional(),
  before: z.strictObject({ columns: ColumnsSchema }).optional(),
  arrow: z.strictObject({ at: PointSchema, t: words }).optional(),
  drag: z.array(z.enum(MACHINE_DRAGS)).max(3).default([]),
  hasExtraOne: z.boolean().default(false),
  shows: z.array(z.enum(MACHINE_SHOWS)).min(1).max(3),
  moves: z.array(MoveSchema).max(4).default([]),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const MachinePartsSchema = z.strictObject(machineShape);
export type MachineBoard = z.infer<typeof MachinePartsSchema>;

export const machineFrom = (change: { columns?: Machine["columns"]; shift?: Machine["shift"] } | undefined): Machine => ({ columns: change?.columns ?? DOES_NOTHING.columns, shift: change?.shift ?? DOES_NOTHING.shift });

export function machineProblems(board: MachineBoard): string[] {
  const problems: string[] = [];
  const { drag, moves, tasks, arrow, shows, before, stars } = board;
  const { columns, shift } = machineFrom(board.start);
  const keys = new Set(moves.map((move) => move.key));
  const fits = (point: Machine["shift"]) => samePoint(point, snapTo(board, point));
  if (!drag.length && !moves.length) problems.push("a machine needs something to drag or a move to press");
  if (new Set(drag).size !== drag.length) problems.push("a part is dragged once");
  if (keys.size !== moves.length) problems.push("two moves share a key");
  if (tasks.some((task) => task.goal.ran?.some((key) => !keys.has(key)))) problems.push("a goal waits for a move that is not there");
  if ((drag.includes("arrow") || shows.includes("lands") || tasks.some(({ goal }) => goal.arrow ?? goal.lands ?? goal.times !== undefined)) && !arrow) problems.push("landing needs an arrow");
  if (arrow && !fits(arrow.at)) problems.push("the arrow lies outside the picture or between its lines");
  if ((drag.includes("first") || drag.includes("second")) && drag.includes("middle")) problems.push("drag the landing spots or the middle, not both");
  if ([...columns, shift].some((point) => !fits(point)) || shift.some((n) => n !== 0) && (drag.includes("first") || drag.includes("second"))) problems.push("the machine starts outside the picture or between its lines");
  if (tasks.some(({ goal }) => [goal.first, goal.second, goal.middle, goal.arrow].some((point) => point && !fits(point)))) problems.push("a goal lies outside the picture or between its lines");
  if (tasks.some(({ goal }) => MACHINE_DRAGS.some((part) => goal[part] && !drag.includes(part)) && !moves.length)) problems.push("a goal waits for a part that cannot be dragged");
  const comesLater = (move: MachineMove | undefined, task: number) => (move?.from ?? 0) > task;
  const flatMoves = moves.filter((move) => move.columns && areaOf(machineFrom(move)) === 0);
  if (tasks.some(({ goal }, i) => goal.ran?.some((key) => comesLater(moves.find((move) => move.key === key), i)) || goal.isStuck && [flatMoves, moves.filter((move) => move.undo)].some((needed) => needed.length && needed.every((move) => comesLater(move, i))))) problems.push("a goal waits for a move that comes later");
  if (moves.some((move) => (move.from ?? 0) >= tasks.length)) problems.push("a move comes after the last task");
  if (stars.some((star) => !fits(star.at))) problems.push("a star lies outside the picture or between its lines");
  if (before && areaOf(machineFrom(before)) === 0) problems.push("nothing can bring back what a flat machine did before");
  if (tasks.some((task) => task.goal.isBack) && !before) problems.push("only a machine that ran before can be undone by hand (before)");
  if (tasks.some((task) => task.goal.isStuck) && !(moves.some((move) => move.undo) && flatMoves.length)) problems.push("getting stuck needs an undo and a flat machine");
  return problems;
}
