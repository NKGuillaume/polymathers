import { z } from "zod";
import { LINE_PARTS } from "@/lib/clues";
import { samePoint, snapTo } from "@/lib/plane";
import { PlaneSchema, PointSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
const place = z.number().int().min(0);
const MOST_CLUES = 3;
const MOST_FOUND = 5;
export const CLUES_SHOWS = ["checks", "answers", "rank", "table"] as const;
export type CluesShows = (typeof CLUES_SHOWS)[number];

const GoalSchema = z
  .strictObject({
    fits: z.literal(true).optional(),
    found: z.number().int().min(2).max(MOST_FOUND).optional(),
    answers: z.enum(["none", "one", "many"]).optional(),
    line: z.strictObject({ clue: place, x: z.number().optional(), y: z.number().optional(), is: z.number().optional() }).optional(),
  })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type ClueGoal = z.infer<typeof GoalSchema>;

const MoveSchema = z
  .strictObject({ key: words, t: words, from: place.optional(), clue: place, by: z.number().optional(), add: z.strictObject({ clue: place, times: z.number() }).optional() })
  .refine((move) => move.by !== 0, "a step that multiplies by 0 loses a clue")
  .refine((move) => move.add || move.by !== undefined, "a step stretches a clue (by) or adds another one to it (add)")
  .refine((move) => move.add?.clue !== move.clue, "a clue is not added to itself");

export const cluesShape = {
  x: PlaneSchema.shape.x,
  y: PlaneSchema.shape.y,
  names: PlaneSchema.shape.names,
  clues: z.array(z.strictObject({ t: words, x: z.number(), y: z.number(), is: z.number(), from: place.optional() })).min(1).max(MOST_CLUES),
  spot: z.strictObject({ at: PointSchema, t: words }).optional(),
  dials: z.array(z.strictObject({ clue: place, part: z.enum(LINE_PARTS), t: words, limits: PointSchema, also: z.strictObject({ clue: place, part: z.enum(LINE_PARTS) }).optional(), from: place.optional() })).max(2).default([]),
  moves: z.array(MoveSchema).max(4).default([]),
  shows: z.array(z.enum(CLUES_SHOWS)).min(1).max(3),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const CluesPartsSchema = z.strictObject(cluesShape);
export type CluesBoard = z.infer<typeof CluesPartsSchema>;

export function cluesProblems(board: CluesBoard): string[] {
  const problems: string[] = [];
  const { clues, spot, dials, moves, tasks } = board;
  const named = [...dials.flatMap((dial) => [dial.clue, dial.also?.clue ?? dial.clue]), ...moves.flatMap((move) => [move.clue, move.add?.clue ?? move.clue]), ...tasks.flatMap(({ goal }) => (goal.line ? [goal.line.clue] : []))];
  if (!spot && !dials.length && !moves.length) problems.push("clues need a spot to drag, a dial to turn or a step to press");
  if (named.some((clue) => clue >= clues.length)) problems.push("a clue is named that is not there");
  if (clues.every((clue) => clue.from)) problems.push("one clue has to be there from the start");
  if (spot && !samePoint(spot.at, snapTo(board, spot.at))) problems.push("the spot lies outside the picture or between its lines");
  if (tasks.some(({ goal }) => goal.fits || goal.found) && !spot) problems.push("only a spot can fit the clues (spot)");
  if (dials.some(({ clue, part, limits: [low, high] }) => clue < clues.length && (clues[clue][part] < low || clues[clue][part] > high))) problems.push("a dial starts outside its limits");
  if (dials.some(({ clue, part, also }) => also && also.clue < clues.length && clue < clues.length && clues[also.clue][also.part] !== clues[clue][part])) problems.push("a dial that turns two numbers starts with the same one in both");
  if (new Set(moves.map((move) => move.key)).size !== moves.length) problems.push("two steps share a key");
  return problems;
}
