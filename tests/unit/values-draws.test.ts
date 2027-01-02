import path from "node:path";
import { describe, expect, it } from "vitest";
import { DrawsPartsSchema, drawsProblems, type Draws } from "@/lib/content/draws";
import { FigureSchema } from "@/lib/content/figure";
import { loadContent } from "@/lib/content/load";
import { ValuesPartsSchema, valuesProblems, type Values } from "@/lib/content/values";
import { columnsOf, isMarked, MOST_DRAWS, playDraws, readDraws, solveDraws, startDraws, truthOf, type DrawsAct } from "@/lib/draws";
import { playValues, readValues, startValues, type ValuesAct } from "@/lib/values";

const { lessons } = loadContent(path.resolve(__dirname, "../../content"));
const figuresOf = (kind: string) => lessons.flatMap(({ slug, sections }) => sections.flatMap(({ figures }) => (figures ?? []).filter((figure) => figure.kind === kind).map((figure) => [`${slug}: ${figure.caption}`, figure] as const)));

const rows = [{ t: "a", value: 2 }, { t: "b", value: 4 }, { t: "c", value: 9 }];
const board = (extra: object = {}) => ValuesPartsSchema.parse({ range: [0, 10], rows, lines: ["mean"], shows: [{ value: "mean", t: "Mean" }], tasks: [{ t: "t", goal: { mean: [6, 6] }, way: [5, 4, 9], done: "d" }], hints: ["h"], ...extra });
const playRows = (one: Values, acts: ValuesAct[]) => acts.reduce((state, act) => playValues(one, state, act), startValues(one));
const COIN = [[0, 1], [1, 1]];
const luck = (extra: object = {}) =>
  DrawsPartsSchema.parse({ from: { how: "sample", pool: COIN, result: "total", sizes: [10, 4] }, sizeName: "Coins", seed: 7, press: [{ times: 1, t: "One" }, { times: 100, t: "Many" }], axis: [0, 10], bin: 1, shows: [{ value: "draws", t: "Draws" }], tasks: [{ t: "t", goal: { draws: [200, 5000] }, done: "d" }], hints: ["h"], ...extra });
const playLuck = (one: Draws, acts: DrawsAct[]) => acts.reduce((state, act) => playDraws(one, state, act), startDraws(one));
const draw = (times: number): DrawsAct => ({ do: "draw", times });

describe("rows of numbers", () => {
  it("in the real lessons can all be finished, one goal at a time", () => {
    const stuck = figuresOf("values").filter(([, figure]) => {
      const one = figure as Values;
      return one.tasks.some((_, goalAt) => playRows(one, one.tasks.slice(0, goalAt + 1).flatMap(({ way }) => way.map((to, row): ValuesAct => ({ do: "move", row, to })))).tasksDone <= goalAt);
    });
    expect(stuck.map(([name]) => name)).toEqual([]);
  });

  it("know their mean, median and spread", () => {
    expect(readValues(board(), [2, 4, 9])).toMatchObject({ count: 3, total: 15, mean: 5, median: 4, high: 9 });
    expect(readValues({ rows: [{ t: "a", value: 0, times: 1 }, { t: "b", value: 4, times: 1 }] }, [0, 4])).toMatchObject({ median: 2, spread: 2, variance: 4 });
  });

  it("count a row as often as it says", () => {
    const tickets = { rows: [{ t: "nothing", value: 0, times: 9 }, { t: "prize", value: 10, times: 1 }] };
    expect(readValues(tickets, [0, 10])).toMatchObject({ count: 10, mean: 1, median: 0, high: 0 });
  });

  it("stay on the scale, and ignore what can’t be moved", () => {
    const one = board({ rows: [{ t: "a", value: 2 }, { t: "b", value: 4, isFixed: true }, rows[2]], tasks: [{ t: "t", goal: { mean: [6, 6] }, way: [5, 4, 9], done: "d" }] });
    expect(playRows(one, [{ do: "move", row: 0, to: 99 }]).values).toEqual([10, 4, 9]);
    const start = startValues(one);
    for (const act of [{ do: "move", row: 1, to: 9 }, { do: "move", row: 7, to: 1 }, { do: "move", row: 0, to: NaN }, { do: "move", row: 0, to: 2 }] as const) expect(playValues(one, start, act)).toBe(start);
  });

  it("come back when started again, and keep the goals that are done", () => {
    expect(playRows(board(), [{ do: "move", row: 0, to: 5 }, { do: "again" }])).toEqual({ values: [2, 4, 9], tasksDone: 1 });
  });

  it.each([
    [{ rows: [{ t: "a", value: 20 }, rows[1]], tasks: [{ t: "t", goal: { mean: [6, 6] }, way: [5, 7], done: "d" }] }, /outside the range/],
    [{ rows: [rows[0], rows[0], rows[2]] }, /share a name/],
    [{ tasks: [{ t: "t", goal: { mean: [6, 6] }, way: [5, 4], done: "d" }] }, /one value for each row/],
    [{ tasks: [{ t: "t", goal: { mean: [6, 6] }, way: [5, 5, 9], done: "d" }] }, /doesn’t reach/],
    [{ tasks: [{ t: "t", goal: { mean: [5, 6] }, way: [5, 4, 9], done: "d" }] }, /before the learner starts/],
  ])("are refused when a learner could not play them %#", (extra, why) => {
    expect(valuesProblems(board(extra)).join()).toMatch(why);
  });
});

describe("draws", () => {
  it("in the real lessons can all be finished with the buttons", () => {
    expect(figuresOf("draws").filter(([, figure]) => !solveDraws(figure as Draws)).map(([name]) => name)).toEqual([]);
  });

  it("are the same for every learner, and go on after starting again", () => {
    const first = playLuck(luck(), [draw(100)]);
    expect(playLuck(luck(), [draw(100)])).toEqual(first);
    const second = playLuck(luck(), [draw(100), { do: "again" }, draw(100)]);
    expect(second.results).toHaveLength(100);
    expect(second.results).not.toEqual(first.results);
  });

  it("are as fair as the pool", () => {
    const one = luck();
    const now = readDraws(one, playLuck(one, [draw(MOST_DRAWS)]));
    expect(now.average).toBeCloseTo(5, 0);
    expect(now.spread).toBeCloseTo(Math.sqrt(10) / 2, 1);
    expect(now.middle).toEqual([2, 8]);
  });

  it("hold their number, and refuse what isn’t one", () => {
    expect(playLuck(luck(), [draw(MOST_DRAWS), draw(1)]).results).toHaveLength(MOST_DRAWS);
    const start = startDraws(luck());
    for (const act of [draw(0), draw(-3), draw(NaN), { do: "size", to: 11 }, { do: "size", to: 10 }, { do: "again" }] as DrawsAct[]) expect(playDraws(luck(), start, act)).toBe(start);
  });

  it("put every result in a column, also one beyond the edge", () => {
    const one = luck({ axis: [3, 7], mark: { from: 7 } });
    const { results } = playLuck(one, [draw(500)]);
    const columns = columnsOf(one, results);
    expect(columns.reduce((sum, { count }) => sum + count, 0)).toBe(500);
    expect(columns.reduce((sum, { marked }) => sum + marked, 0)).toBe(results.filter(({ at }) => at >= 7).length);
  });

  it("catch the truth about as often as the reach promises", () => {
    const one = luck({ from: { how: "ranges", pool: COIN, reach: 1.96, sizes: [100] }, sizeName: undefined, axis: [0, 1], bin: 0.5 });
    expect(truthOf(one)).toBe(0.5);
    const exactShareMissed = 5.7;
    expect(Math.abs(readDraws(one, playLuck(one, [draw(MOST_DRAWS)])).marked! - exactShareMissed)).toBeLessThan(1);
    expect(isMarked(one, { at: 0.4, low: 0.3, high: 0.5 })).toBe(false);
    expect(isMarked(one, { at: 0.4, low: 0.3, high: 0.49 })).toBe(true);
  });

  it("shuffle the names, not the numbers", () => {
    const one = luck({ from: { how: "shuffle", a: [1, 2, 3], b: [4, 5, 6] }, sizeName: undefined, axis: [-3, 3] });
    const state = playLuck(one, [draw(1000)]);
    expect(Math.max(...state.results.map(({ at }) => at))).toBe(3);
    expect(readDraws(one, state).average).toBeCloseTo(0, 0);
    expect(state.lastPicked[0] + state.lastPicked[1]).toBeCloseTo(7);
  });

  it.each([
    [{ bin: 0.1 }, /wider bin/],
    [{ sizeName: undefined }, /need a name/],
    [{ shows: [{ value: "marked", t: "m" }] }, /needs a mark/],
    [{ line: { at: 11, t: "l" } }, /outside the axis/],
    [{ tasks: [{ t: "t", goal: { size: [99, 99] }, done: "d" }] }, /don’t reach/],
    [{ tasks: [{ t: "t", goal: { draws: [0, 5] }, done: "d" }] }, /before the learner starts/],
  ])("are refused when a learner could not play them %#", (extra, why) => {
    expect(drawsProblems(luck(extra)).join()).toMatch(why);
  });

  it("are read as a figure, with the same checks", () => {
    const figure = { ...luck(), kind: "draws", alt: "Columns that grow with every draw, above a line from 0 to 10.", caption: "Throw." };
    expect(FigureSchema.safeParse(figure).success).toBe(true);
    expect(FigureSchema.safeParse({ ...figure, bin: 0.1 }).success).toBe(false);
  });
});
