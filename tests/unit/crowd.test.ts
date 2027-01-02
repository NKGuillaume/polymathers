import path from "node:path";
import { describe, expect, it } from "vitest";
import { CrowdPartsSchema, crowdProblems, type Crowd } from "@/lib/content/crowd";
import { FigureSchema } from "@/lib/content/figure";
import { loadContent } from "@/lib/content/load";
import { CROWD, crowdGoalMet, dialPlaces, dialValue, playCrowd, readCrowd, startCrowd, type CrowdAct, type People } from "@/lib/crowd";
import { solveCrowd } from "./solve-board";

const root = path.resolve(__dirname, "../../content");
const crowds = loadContent(root).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).flatMap((figure) => (figure.kind === "crowd" ? [[`${lesson.slug}: ${figure.caption}`, figure as Crowd] as const] : []))));
const groups = { both: "both", onlyA: "only a", onlyB: "only b", neither: "neither" };
const aTask = (goal: object) => ({ t: "t", goal, done: "d" });
const overlapping = (extra: object = {}) => CrowdPartsSchema.parse({ groups, start: { both: 5, onlyA: 35, onlyB: 25 }, dials: [{ turns: "overlap", t: "Both" }], shows: [{ value: "either", t: "Either" }], tasks: [aTask({ either: 70 })], hints: ["h"], ...extra });
const ALL_SHARES = [{ turns: "size", t: "a" }, { turns: "inside", t: "b in a" }, { turns: "outside", t: "b outside a" }];
const shares = (extra: object = {}) => overlapping({ start: { both: 9, onlyA: 1, onlyB: 9 }, dials: ALL_SHARES, tasks: [aTask({ back: 90 })], ...extra });
const playAll = (one: Crowd, acts: CrowdAct[]) => acts.reduce((state, act) => playCrowd(one, state, act), startCrowd(one));
const total = ({ both, onlyA, onlyB }: People) => both + onlyA + onlyB;

it("every crowd in the real lessons can be finished, and no goal is met by the move that met the one before", () => {
  const stuck = [...new Map(crowds)].filter(([, one]) => {
    const steps = solveCrowd(one);
    if (steps?.length !== one.tasks.length || steps.some((acts) => !acts.length)) return true;
    let state = startCrowd(one);
    return steps.some((acts, at) => {
      state = acts.reduce((before, act) => playCrowd(one, before, act), state);
      return at + 1 < one.tasks.length && crowdGoalMet(one.tasks[at + 1].goal, state);
    });
  });
  expect(stuck.map(([name]) => name)).toEqual([]);
});

describe("counting a crowd", () => {
  it("counts nobody twice", () => {
    expect(readCrowd({ both: 5, onlyA: 35, onlyB: 25 })).toMatchObject({ a: 40, b: 30, sum: 70, either: 65, neither: 35 });
  });

  it("tells the two directions apart", () => {
    expect(readCrowd({ both: 9, onlyA: 1, onlyB: 9 })).toMatchObject({ inside: 90, outside: 10, back: 50 });
  });

  it("has no share of an empty group", () => {
    expect(readCrowd({ both: 0, onlyA: 10, onlyB: 0 }).back).toBeNull();
    expect(crowdGoalMet({ back: 0 }, { both: 0, onlyA: 10, onlyB: 0, look: "all" })).toBe(false);
  });
});

describe("the dials", () => {
  it("keep both totals when the overlap changes, and stop where a group would be empty", () => {
    const one = overlapping();
    for (const [to, lands] of [[0, 0], [12, 12], [999, 30], [-5, 0]]) {
      const after = playAll(one, [{ do: "turn", dial: "overlap", to }]);
      expect([after.both, readCrowd(after).a, readCrowd(after).b]).toEqual([lands, 40, 30]);
    }
  });

  it("cannot part two groups that are too large to stand apart", () => {
    expect(playAll(overlapping({ start: { both: 40, onlyA: 30, onlyB: 20 }, tasks: [aTask({ both: 30 })] }), [{ do: "turn", dial: "overlap", to: 0 }]).both).toBe(30);
  });

  it("always leave whole people and exact shares, wherever they stand", () => {
    const start = startCrowd(shares());
    for (const size of dialPlaces(start, "size"))
      for (const inside of dialPlaces(start, "inside"))
        for (const outside of dialPlaces(start, "outside")) {
          const after = playAll(shares(), [{ do: "turn", dial: "inside", to: inside }, { do: "turn", dial: "size", to: size }, { do: "turn", dial: "outside", to: outside }]);
          expect([dialValue(after, "size"), dialValue(after, "inside"), dialValue(after, "outside")]).toEqual([size, inside, outside]);
          expect(Number.isInteger(after.both) && Number.isInteger(after.onlyB) && total(after) <= CROWD).toBe(true);
        }
  });

  it("ignore a dial that is not there, a number that is none, and a value they already have", () => {
    const one = overlapping();
    const start = startCrowd(one);
    expect(playCrowd(one, start, { do: "turn", dial: "size", to: 50 })).toBe(start);
    expect(playCrowd(one, start, { do: "turn", dial: "overlap", to: NaN })).toBe(start);
    expect(playCrowd(one, start, { do: "turn", dial: "overlap", to: 5 })).toBe(start);
    expect(playCrowd(one, start, { do: "look", at: "a" })).toBe(start);
  });
});

it("starting again brings the first crowd back and keeps the goals that are done", () => {
  const one = overlapping();
  const after = playAll(one, [{ do: "turn", dial: "overlap", to: 0 }, { do: "again" }]);
  expect([after.both, after.tasksDone]).toEqual([5, 1]);
});

it("the same share on both sides is what equal means", () => {
  const one = overlapping({ start: { both: 0, onlyA: 40, onlyB: 50 }, tasks: [aTask({ isSame: true })] });
  expect(dialPlaces(startCrowd(one), "overlap").filter((to) => playAll(one, [{ do: "turn", dial: "overlap", to }]).tasksDone)).toEqual([20]);
});

it.each([
  [overlapping({ start: { both: 50, onlyA: 40, onlyB: 30 } }), /more than 100/],
  [overlapping({ dials: [{ turns: "overlap", t: "a" }, { turns: "size", t: "b" }] }), /stands alone/],
  [overlapping({ dials: [{ turns: "overlap", t: "a" }, { turns: "overlap", t: "b" }] }), /there once/],
  [overlapping({ groups: { ...groups, neither: "both" } }), /share a name/],
  [overlapping({ tasks: [aTask({ either: 90 })] }), /never make/],
  [overlapping({ tasks: [aTask({ either: 65 })] }), /before the learner starts/],
  [overlapping({ tasks: [aTask({ look: "a" })] }), /no buttons/],
  [shares({ start: { both: 9, onlyA: 2, onlyB: 9 } }), /steps of 10/],
])("is refused when a learner could not play it %#", (one, why) => {
  expect(crowdProblems(one).join()).toMatch(why);
});

it("is read as a figure, with the same checks", () => {
  const figure = { ...overlapping(), kind: "crowd", alt: "One hundred people, drawn as squares and circles, filled or hollow.", caption: "Turn the dial." };
  expect(FigureSchema.safeParse(figure).success).toBe(true);
  expect(FigureSchema.safeParse({ ...figure, tasks: [aTask({ either: 90 })] }).success).toBe(false);
});
