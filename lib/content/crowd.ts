import { z } from "zod";
import { CROWD, crowdGoalProblems, RATE_STEP } from "@/lib/crowd";

const words = z.string().regex(/\S/, "must not be blank");
export const CROWD_DIALS = ["overlap", "size", "inside", "outside"] as const;
export type CrowdDial = (typeof CROWD_DIALS)[number];
export const CROWD_SHOWS = ["both", "either", "neither", "sum", "inside", "outside", "back"] as const;
export type CrowdShows = (typeof CROWD_SHOWS)[number];
export const CROWD_LOOKS = ["all", "a", "b"] as const;
export type CrowdLook = (typeof CROWD_LOOKS)[number];

const people = z.number().int().min(0).max(CROWD);
const GoalSchema = z
  .strictObject({ size: people.optional(), both: people.optional(), either: people.optional(), neither: people.optional(), inside: z.number().optional(), outside: z.number().optional(), back: z.number().optional(), isSame: z.literal(true).optional(), look: z.enum(CROWD_LOOKS).optional() })
  .refine((goal) => Object.keys(goal).length > 0, "a goal needs at least one condition");
export type CrowdGoal = z.infer<typeof GoalSchema>;

const LONGEST_GROUP_NAME = 24;
const groupName = words.max(LONGEST_GROUP_NAME);
export const crowdShape = {
  groups: z.strictObject({ both: groupName, onlyA: groupName, onlyB: groupName, neither: groupName }),
  start: z.strictObject({ both: people, onlyA: people, onlyB: people }),
  dials: z.array(z.strictObject({ turns: z.enum(CROWD_DIALS), t: words })).min(1).max(3),
  looks: z.strictObject({ a: words, b: words }).optional(),
  shows: z.array(z.strictObject({ value: z.enum(CROWD_SHOWS), t: words })).min(1).max(4),
  tasks: z.array(z.strictObject({ t: words, goal: GoalSchema, done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const CrowdPartsSchema = z.strictObject(crowdShape);
export type Crowd = z.infer<typeof CrowdPartsSchema>;

export function crowdProblems(crowd: Crowd): string[] {
  const problems: string[] = [];
  const { groups, start, dials, looks, tasks } = crowd;
  const turns = dials.map((dial) => dial.turns);
  const size = start.both + start.onlyA;
  const isRoundRate = (part: number, whole: number) => (part * RATE_STEP) % whole === 0;
  if (start.both + start.onlyA + start.onlyB > CROWD) problems.push(`the groups hold more than ${CROWD} people`);
  if (new Set(turns).size !== turns.length) problems.push("a dial is there once");
  if (turns.includes("overlap") && turns.length > 1) problems.push("the overlap dial keeps both totals, so it stands alone");
  if (new Set(Object.values(groups)).size !== Object.keys(groups).length) problems.push("two groups share a name");
  if (!turns.includes("overlap") && (size < RATE_STEP || size > CROWD - RATE_STEP || size % RATE_STEP !== 0 || !isRoundRate(start.both, size) || !isRoundRate(start.onlyB, CROWD - size))) problems.push(`dials for shares need groups and shares in steps of ${RATE_STEP}`);
  if (tasks.some(({ goal }) => goal.look) && !looks) problems.push("a goal asks to look at a group, and there are no buttons for it (looks)");
  return problems.length ? problems : crowdGoalProblems(crowd);
}
