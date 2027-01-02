import type { Crowd, CrowdDial, CrowdGoal, CrowdLook } from "@/lib/content/crowd";
import { tidy, type Point } from "@/lib/plane";

export const CROWD = 100;
export const RATE_STEP = 10;
const PERCENT = 100;

export type People = { both: number; onlyA: number; onlyB: number };
export type CrowdState = People & { look: CrowdLook; tasksDone: number };
export type CrowdAct = { do: "turn"; dial: CrowdDial; to: number } | { do: "look"; at: CrowdLook } | { do: "again" };

const share = (part: number, whole: number) => (whole ? (part / whole) * PERCENT : null);
export function readCrowd({ both, onlyA, onlyB }: People) {
  const a = both + onlyA;
  const b = both + onlyB;
  const either = both + onlyA + onlyB;
  return { a, b, both, either, neither: CROWD - either, sum: a + b, inside: share(both, a), outside: share(onlyB, CROWD - a), back: share(both, b) };
}

export const dialRange = (people: People, dial: CrowdDial): Point => {
  const { a, b } = readCrowd(people);
  if (dial === "overlap") return [Math.max(0, a + b - CROWD), Math.min(a, b)];
  return dial === "size" ? [RATE_STEP, CROWD - RATE_STEP] : [0, PERCENT];
};
export const dialStep = (dial: CrowdDial) => (dial === "overlap" ? 1 : RATE_STEP);
export const dialValue = (people: People, dial: CrowdDial) => {
  const { a, both, inside, outside } = readCrowd(people);
  return tidy({ overlap: both, size: a, inside: inside ?? 0, outside: outside ?? 0 }[dial]);
};

const fromShares = (size: number, inside: number, outside: number): People => {
  const both = Math.round((size * inside) / PERCENT);
  return { both, onlyA: size - both, onlyB: Math.round(((CROWD - size) * outside) / PERCENT) };
};

function turned(people: People, dial: CrowdDial, asked: number): People {
  const [low, high] = dialRange(people, dial);
  const step = dialStep(dial);
  const to = Math.min(high, Math.max(low, Math.round(asked / step) * step));
  const { a, b } = readCrowd(people);
  if (dial === "overlap") return { both: to, onlyA: a - to, onlyB: b - to };
  const shares = { size: a, inside: dialValue(people, "inside"), outside: dialValue(people, "outside"), [dial]: to };
  return fromShares(shares.size, shares.inside, shares.outside);
}

const isNear = (shown: number | null, goal: number | undefined) => goal === undefined || (shown !== null && tidy(shown) === tidy(goal));
export function crowdGoalMet(goal: CrowdGoal, state: People & { look: CrowdLook }): boolean {
  const now = readCrowd(state);
  return (
    isNear(now.a, goal.size) && isNear(now.both, goal.both) && isNear(now.either, goal.either) && isNear(now.neither, goal.neither) &&
    isNear(now.inside, goal.inside) && isNear(now.outside, goal.outside) && isNear(now.back, goal.back) &&
    (!goal.isSame || (now.inside !== null && now.outside !== null && tidy(now.inside) === tidy(now.outside))) &&
    (!goal.look || state.look === goal.look)
  );
}

export const startCrowd = ({ start }: Pick<Crowd, "start">): CrowdState => ({ ...start, look: "all", tasksDone: 0 });

function changed(crowd: Crowd, state: CrowdState, act: CrowdAct): CrowdState {
  if (act.do === "again") return { ...state, ...crowd.start, look: "all" };
  if (act.do === "look") return act.at === state.look || (act.at !== "all" && !crowd.looks) ? state : { ...state, look: act.at };
  if (!Number.isFinite(act.to) || !crowd.dials.some((dial) => dial.turns === act.dial)) return state;
  const people = turned(state, act.dial, act.to);
  return dialValue(people, act.dial) === dialValue(state, act.dial) ? state : { ...state, ...people };
}

export function playCrowd(crowd: Crowd, before: CrowdState, act: CrowdAct): CrowdState {
  const state = changed(crowd, before, act);
  const task = crowd.tasks[state.tasksDone];
  if (state === before || act.do === "again" || !task || !crowdGoalMet(task.goal, state)) return state;
  return { ...state, tasksDone: state.tasksDone + 1 };
}

export const dialPlaces = (people: People, dial: CrowdDial): number[] => {
  const [low, high] = dialRange(people, dial);
  const step = dialStep(dial);
  return Array.from({ length: (high - low) / step + 1 }, (_, i) => low + i * step);
};

export function crowdGoalProblems(crowd: Crowd): string[] {
  const problems: string[] = [];
  const reached = crowd.dials.reduce<People[]>((places, { turns }) => places.flatMap((people) => dialPlaces(people, turns).map((to) => turned(people, turns, to))), [crowd.start]);
  const looks: CrowdLook[] = crowd.looks ? ["all", "a", "b"] : ["all"];
  if (crowd.tasks.some(({ goal }) => !reached.some((people) => looks.some((look) => crowdGoalMet(goal, { ...people, look }))))) problems.push("a goal asks for a crowd that the dials never make");
  if (crowdGoalMet(crowd.tasks[0].goal, startCrowd(crowd))) problems.push("the first goal is met before the learner starts");
  return problems;
}
