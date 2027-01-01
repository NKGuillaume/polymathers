import path from "node:path";
import { describe, expect, it } from "vitest";
import { FigureSchema } from "@/lib/content/figure";
import { loadContent } from "@/lib/content/load";
import { MotionPartsSchema, motionProblems, type Motion } from "@/lib/content/motion";
import { averageSlope, averageSpeed, movedBy, playMotion, runnerAt, shownTime, slopeAt, startMotion, trackOf, valueAt, type MotionAct } from "@/lib/motion";
import { solveMotion } from "./solve-board";

const root = path.resolve(__dirname, "../../content");
const motions = loadContent(root).lessons.flatMap((lesson) => lesson.sections.flatMap((section) => (section.figures ?? []).flatMap((figure) => (figure.kind === "motion" ? [[`${lesson.slug}: ${figure.caption}`, figure as Motion] as const] : []))));
const motion = (extra: object = {}) => MotionPartsSchema.parse({ y: [-4, 8], points: [0, 2, 4, 6, 8], tasks: [{ t: "t", goal: { at: [[4, 4]] }, done: "d" }], hints: ["h"], ...extra });
const playAll = (one: Motion, acts: MotionAct[]) => acts.reduce((state, act) => playMotion(one, state, act), startMotion(one));

it("every motion picture in the real lessons can be finished, and no task is done at the start", () => {
  const stuck = [...new Map(motions)].filter(([, one]) => {
    const steps = solveMotion(one);
    return steps?.length !== one.tasks.length || steps.some((acts) => !acts.length);
  });
  expect(stuck.map(([name]) => name)).toEqual([]);
});

describe("a run to the right and back", () => {
  const positions = [0, 2, 4, 6, 4];

  it("counts the way back in the speed and takes it off the velocity", () => {
    expect([averageSlope(positions), averageSpeed(positions)]).toEqual([1, 2]);
    expect([averageSlope([0, 6, 0]), averageSpeed([0, 6, 0])]).toEqual([0, 6]);
    expect(averageSlope([3, 1, -3])).toBe(-3);
  });

  it("has the velocity of the second that is running, and at the end that of the last one", () => {
    expect([0, 2.9, 3, 3.5, 4].map((time) => slopeAt(positions, time))).toEqual([2, 2, -2, -2, -2]);
  });

  it("says where the runner is at the tenth of a second it shows", () => {
    expect([3.414, 2.96, 0.04].map((time) => valueAt(positions, shownTime(time)))).toEqual([5.2, 6, 0]);
  });

  it("is between two points in between two seconds, and never off the ends", () => {
    expect([-1, 0, 0.5, 3.5, 4, 99].map((time) => valueAt(positions, time))).toEqual([0, 0, 1, 5, 4, 4]);
  });
});

describe("a velocity picture", () => {
  const velocities = [0, 2, 4, 4, -2];

  it("moves the runner by the area under the line, and back when the line is below zero", () => {
    expect([0, 1, 1.5, 2, 3, 4].map((time) => movedBy(velocities, time))).toEqual([0, 1, 2.25, 4, 8, 9]);
    expect(movedBy([-3, -3, -3], 2)).toBe(-6);
    expect(movedBy([2, -2, 2], 1)).toBe(0);
  });

  it("agrees with many tiny steps added up", () => {
    const steps = 40_000;
    const sum = Array.from({ length: steps }, (_, i) => valueAt(velocities, ((i + 0.5) * 4) / steps) * (4 / steps)).reduce((a, b) => a + b, 0);
    expect(movedBy(velocities, 4)).toBeCloseTo(sum, 5);
  });

  it("keeps the runner on the track whatever the learner drags", () => {
    for (const edge of [-4, 8]) {
      const one = motion({ of: "velocity", points: [edge, edge, edge, edge, edge] });
      const [low, high] = trackOf(one);
      const { position } = runnerAt(one, one.points, 4);
      expect(position >= low && position <= high).toBe(true);
    }
  });

  it("is finished by the way the runner moved", () => {
    const one = motion({ of: "velocity", points: [0, 0, 0], tasks: [{ t: "t", goal: { moved: 3 }, done: "d" }] });
    expect(playAll(one, [{ do: "set", second: 1, to: 2 }]).tasksDone).toBe(0);
    expect(playAll(one, [{ do: "set", second: 1, to: 3 }]).tasksDone).toBe(1);
  });
});

describe("a motion picture", () => {
  it("keeps a dragged point on whole meters inside the picture", () => {
    const one = motion();
    for (const [to, lands] of [[999, 8], [-999, -4], [2.4, 2], [-0.2, 0]]) {
      const at = playAll(one, [{ do: "set", second: 1, to }]).points[1];
      expect(Object.is(at, lands)).toBe(true);
    }
  });

  it("ignores a second that is not there, and a point that stays where it is", () => {
    const one = motion();
    const start = startMotion(one);
    for (const second of [-1, 5, 1.5, NaN]) expect(playMotion(one, start, { do: "set", second, to: 3 })).toBe(start);
    expect(playMotion(one, start, { do: "set", second: 1, to: 2 })).toBe(start);
    expect(playMotion(one, start, { do: "set", second: 1, to: NaN })).toBe(start);
  });

  it("needs the run to be played again after a point moved", () => {
    const one = motion({ tasks: [{ t: "t", goal: { at: [[4, 4]], isPlayed: true }, done: "d" }] });
    expect(playAll(one, [{ do: "play" }, { do: "set", second: 4, to: 4 }]).tasksDone).toBe(0);
    expect(playAll(one, [{ do: "set", second: 4, to: 4 }, { do: "play" }]).tasksDone).toBe(1);
  });

  it("starts again with the first points and keeps the goals that are done", () => {
    const one = motion();
    const after = playAll(one, [{ do: "set", second: 4, to: 4 }, { do: "again" }]);
    expect([after.points, after.tasksDone]).toEqual([one.points, 1]);
  });

  it.each([
    [{ points: [0, 2, 99] }, /starts outside the picture/],
    [{ tasks: [{ t: "t", goal: { at: [[9, 4]] }, done: "d" }] }, /second that is not there/],
    [{ tasks: [{ t: "t", goal: { at: [[2, 99]] }, done: "d" }] }, /outside the picture/],
    [{ tasks: [{ t: "t", goal: { slope: 13 }, done: "d" }] }, /too steep for the picture/],
    [{ tasks: [{ t: "t", goal: { averageSlope: 9 }, done: "d" }] }, /too steep for the picture/],
    [{ tasks: [{ t: "t", goal: { averageSlope: 0.3 }, done: "d" }] }, /never comes out/],
    [{ tasks: [{ t: "t", goal: { moved: 4 }, done: "d" }] }, /only a velocity picture/],
    [{ of: "velocity", tasks: [{ t: "t", goal: { moved: 33 }, done: "d" }] }, /can never move/],
    [{ of: "velocity", tasks: [{ t: "t", goal: { moved: 1.2 }, done: "d" }] }, /can never move/],
  ])("is refused when a learner could not finish it: %j", (extra, why) => {
    expect(motionProblems(motion(extra)).join()).toMatch(why);
  });

  it.each([{ points: [0, 1] }, { points: [0, 1.5, 2] }, { y: [1, 9] }, { y: [0, 40] }, { tasks: [{ t: "t", goal: {}, done: "d" }] }, { speed: 3 }])("is refused when it can't be drawn or asks for nothing: %j", (extra) => {
    expect(() => motion(extra)).toThrow();
  });

  it("is read as a figure, with the same checks", () => {
    const figure = { ...motion(), kind: "motion", alt: "A track with a runner, and a graph of where the runner is at each second.", caption: "Drag a point." };
    expect(FigureSchema.safeParse(figure).success).toBe(true);
    expect(FigureSchema.safeParse({ ...figure, points: [0, 2, 99] }).success).toBe(false);
  });
});
