import { z } from "zod";
import { LINE_PARTS, type LinePart } from "@/lib/clues";
import { acrossPicture, samePoint, snapTo } from "@/lib/plane";
import { PlaneSchema, PointSchema } from "./plane";

const words = z.string().regex(/\S/, "must not be blank");
const place = z.number().int().min(0);
const MOST_CLUES = 3;
const MOST_FOUND = 5;
const MOST_DIALS = 2;
const MOST_MOVES = 4;
const MOST_TASKS = 3;
export const CLUES_SHOWS = ["checks", "answers", "rank", "table"] as const;

const GoalSchema = z
  .strictObject({
    fits: z.literal(true).optional(),
    found: z.number().int().min(2).max(MOST_FOUND).optional(),
    answers: z.enum(["none", "one", "many"]).optional(),
    line: z.strictObject({ clue: place, x: z.number().optional(), y: z.number().optional(), is: z.number().optional() }).refine((line) => LINE_PARTS.some((part) => line[part] !== undefined), "a line goal needs an x, a y or an is").optional(),
  })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type ClueGoal = z.infer<typeof GoalSchema>;

const MoveSchema = z
  .strictObject({ key: words, t: words, from: place.optional(), clue: place, by: z.number().optional(), add: z.strictObject({ clue: place, times: z.number() }).optional() })
  .refine((move) => move.by !== 0, "a step that multiplies by 0 loses a clue")
  .refine((move) => move.add ? move.add.times !== 0 : move.by !== 1, "a step changes something")
  .refine((move) => move.add || move.by !== undefined, "a step stretches a clue (by) or adds another one to it (add)")
  .refine((move) => move.add?.clue !== move.clue, "a clue is not added to itself");
export type ClueMove = z.infer<typeof MoveSchema>;

const PartSchema = z.strictObject({ clue: place, part: z.enum(LINE_PARTS) });
const DialSchema = PartSchema.extend({ t: words, limits: z.tuple([z.number().int(), z.number().int()]).refine(([low, high]) => low < high, "limits go from low to high"), also: PartSchema.optional(), from: place.optional() });
export type ClueDial = z.infer<typeof DialSchema>;

export const cluesShape = {
  x: PlaneSchema.shape.x,
  y: PlaneSchema.shape.y,
  names: PlaneSchema.shape.names,
  clues: z.array(z.strictObject({ t: words, x: z.number(), y: z.number(), is: z.number(), from: place.optional() })).min(1).max(MOST_CLUES),
  spot: z.strictObject({ at: PointSchema, t: words }).optional(),
  dials: z.array(DialSchema).max(MOST_DIALS).default([]),
  moves: z.array(MoveSchema).max(MOST_MOVES).default([]),
  shows: z.array(z.enum(CLUES_SHOWS)).min(1).max(CLUES_SHOWS.length),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(MOST_TASKS),
  hints: z.array(words).min(1).max(MOST_TASKS),
};
export const CluesPartsSchema = z.strictObject(cluesShape);
export type CluesBoard = z.infer<typeof CluesPartsSchema>;

const repeats = (names: string[]) => new Set(names).size !== names.length;

export function cluesProblems(board: CluesBoard): string[] {
  const problems: string[] = [];
  const { clues, spot, dials, moves, shows, tasks } = board;
  const turned = dials.flatMap((dial) => (dial.also ? [dial, dial.also] : [dial]));
  const named = [...turned.map(({ clue }) => clue), ...moves.flatMap((move) => [move.clue, move.add?.clue ?? move.clue]), ...tasks.flatMap(({ goal }) => (goal.line ? [goal.line.clue] : []))];
  if (named.some((clue) => clue >= clues.length)) return ["a clue is named that is not there"];
  const startOf = ({ clue, part }: { clue: number; part: LinePart }) => clues[clue][part];
  const arrives = (...of: (number | undefined)[]) => Math.max(...of.map((clue) => (clue === undefined ? 0 : clues[clue].from ?? 0)));
  const changesALine = (task: number) => [...dials, ...moves].some((change) => (change.from ?? 0) <= task);
  if (!spot && !dials.length && !moves.length) problems.push("clues need a spot to drag, a dial to turn or a step to press");
  if (clues.every((clue) => clue.from)) problems.push("one clue has to be there from the start");
  if (clues.some((line) => !acrossPicture(board, line))) problems.push("a clue misses the picture");
  if (repeats(clues.map((clue) => clue.t))) problems.push("two clues share a name");
  if (spot && !samePoint(spot.at, snapTo(board, spot.at))) problems.push("the spot lies outside the picture or between its lines");
  if ((shows.includes("checks") || tasks.some(({ goal }) => goal.fits || goal.found)) && !spot) problems.push("only a spot can fit the clues (spot)");
  if (repeats(shows)) problems.push("a readout shows once");
  if (dials.some((dial) => !Number.isInteger(startOf(dial)) || startOf(dial) < dial.limits[0] || startOf(dial) > dial.limits[1])) problems.push("a dial starts outside its limits or between two whole numbers");
  if (dials.some((dial) => dial.also && startOf(dial.also) !== startOf(dial))) problems.push("a dial that turns two numbers starts with the same one in both");
  if (repeats(turned.map(({ clue, part }) => `${clue} ${part}`))) problems.push("two dials turn the same number");
  if (repeats(moves.map((move) => move.key))) problems.push("two steps share a key");
  if (dials.some((dial) => arrives(dial.clue, dial.also?.clue) > (dial.from ?? 0)) || moves.some((move) => arrives(move.clue, move.add?.clue) > (move.from ?? 0)) || tasks.some(({ goal }, task) => arrives(goal.line?.clue) > task)) problems.push("something waits for a clue that comes later");
  if (tasks.some(({ goal }, task) => goal.line && !changesALine(task))) problems.push("a goal waits for a line that nothing changes");
  if ([...clues, ...dials, ...moves].some((one) => (one.from ?? 0) >= tasks.length)) problems.push("something comes after the last task");
  return problems;
}
