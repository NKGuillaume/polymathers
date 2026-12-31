import path from "node:path";
import { describe, expect, it } from "vitest";
import { gradeByRule, parseNumber, SKIP } from "@/lib/assess/rule";
import { loadContent } from "@/lib/content/load";
import { ExerciseSchema } from "@/lib/content/schema";
import { checkPart, NOTHING_WRONG, scoreParts } from "@/lib/content/step-parts";
import { toStepped, type Stepped } from "@/lib/content/stepped";
import { TYPED } from "@/lib/content/task";
import { HELP, HELP_START, helpAfter } from "@/lib/help";

const base = { key: "k", concept: "c", kind: "check", dimension: "application", prompt: "p", reference_answer: "r", difficulty: 2, format: "steps", solved: ["s"] };
const said = { ask: "a", reply: "r" };
const line = { ...said, kind: "line", right: 2, miss: "Not that line." };
const fix = { ...said, kind: "fix", text: "b = {{np.array}}(a) * 2", tiles: [{ t: "list", note: "A list repeats." }], typed: ["b = 2 * np.array(a)"], slips: [{ t: "b = a + a", note: "That joins them." }] };
const code = ["a = [3, 1]", "b = a * 2"];
const parse = (extra: object) => ExerciseSchema.parse({ ...base, ...extra }) as unknown as Stepped;
const why = (extra: object) => ExerciseSchema.safeParse({ ...base, ...extra }).error?.issues.map((issue) => issue.message).join() ?? "";
const keysOf = (parts: object[], extra: object = {}) => toStepped(parse({ parts, ...extra }), "seed").parts;
const check = (key: ReturnType<typeof keysOf>[number], answer: string) => checkPart(key, answer, parseNumber);

describe("a question answered in steps", () => {
  it("never sends the learner the answers, the notes or the accepted lines", () => {
    const { data } = toStepped(parse({ code, parts: [line, fix] }), "seed");
    expect(JSON.stringify(data)).not.toMatch(/Not that line|repeats|joins|2 \* np|"right"|"accept"/);
  });

  it("knows a right line, a wrong line, and Nothing’s wrong", () => {
    const [key] = keysOf([line], { code });
    expect([check(key, "2").isRight, check(key, "1"), check(key, String(NOTHING_WRONG)).isRight]).toEqual([true, { isRight: false, note: "Not that line." }, false]);
  });

  it("takes a typed fix in any accepted form, answers a known slip, and never judges a line it does not know", () => {
    const [, key] = keysOf([line, fix], { code });
    for (const typed of ["b = np.array(a) * 2", "b=np.array( a )*2", "b = 2*np.array(a)"]) expect(check(key, TYPED + typed).isRight, typed).toBe(true);
    expect(check(key, `${TYPED}b = a + a`)).toEqual({ isRight: false, note: "That joins them." });
    expect(check(key, `${TYPED}b = list(a) * 2`).note).toBe("A list repeats.");
    expect(check(key, `${TYPED}b = [x * 2 for x in a]`)).toEqual({ isRight: false, note: "", isUnknown: true });
    expect(check(key, "constructor")).toEqual({ isRight: false, note: "" });
  });

  it("replies to a wrong number and a wrong place", () => {
    const [number, place] = keysOf([{ ...said, kind: "number", right: -3, slips: [{ t: 3, note: "Mind the sign." }] }, { ...said, kind: "place", right: [1, 3], start: [0, 0], t: "you", slips: [{ t: [3, 1], note: "Across first." }] }], { plane: { x: [-4, 4], y: [-4, 4] } });
    expect([check(number, "\u22123").isRight, check(number, "3").note, check(place, "1,3").isRight, check(place, "3,1").note]).toEqual([true, "Mind the sign.", true, "Across first."]);
  });

  it("takes a number at the very edge of its tolerance", () => {
    const [key] = keysOf([{ ...said, kind: "number", right: 33.3, tolerance: 0.1 }]);
    expect([check(key, "33.4").isRight, check(key, "33.41").isRight]).toEqual([true, false]);
  });

  it("scores all parts right as 1, some as less than a pass, and junk or a skip as 0", () => {
    const keys = keysOf([line, fix], { code });
    const right = JSON.stringify(keys.map((key) => key.right));
    expect(scoreParts(right, keys, parseNumber)).toBe(1);
    expect(scoreParts(JSON.stringify([keys[0].right, SKIP]), keys, parseNumber)).toBe(0.5);
    for (const junk of ["", "null", "{}", "[1,2]", '["2"]', '["2","t0","x"]']) expect(scoreParts(junk, keys, parseNumber), junk).toBe(0);
  });

  it.each([
    [{ parts: [line] }, /needs code/],
    [{ code: ["one"], parts: [line] }, /past the end/],
    [{ code, parts: [{ ...line, right: NOTHING_WRONG, isLog: true }] }, /one of them is right/],
    [{ parts: [{ ...fix, text: "no gap" }] }, /exactly one/],
    [{ parts: [{ ...fix, tiles: [{ t: "np.array", note: "n" }] }] }, /tiles must differ/],
    [{ parts: [{ ...fix, slips: [{ t: "b = 2 * np.array(a)", note: "n" }] }] }, /both accepted and wrong/],
    [{ parts: [{ ...said, kind: "place", right: [1, 3], start: [0, 0], t: "you" }] }, /needs a plane/],
    [{ plane: { x: [-2, 2], y: [-2, 2] }, parts: [{ ...said, kind: "place", right: [1, 9], start: [0, 0], t: "you" }] }, /outside the picture/],
    [{ plane: { x: [-2, 2], y: [-2, 2] }, parts: [{ ...said, kind: "place", right: [1.5, 1], start: [0, 0], t: "you" }] }, /between its lines/],
    [{ code, parts: [line, line] }, /only one part can ask for a line/],
    [{ parts: [{ ...fix, tiles: [{ t: "2 * np.array", note: "n" }], typed: ["b = 2 * np.array(a) * 2"] }] }, /both accepted and wrong/],
    [{ parts: [{ ...said, kind: "order", right: ["a", "b", "a"] }] }, /pieces must differ/],
    [{ parts: [{ ...said, kind: "order", right: ["a", "b", "c"], wrong: [{ t: "a", note: "n" }] }] }, /pieces must differ/],
    [{ kind: "end_check", parts: [{ ...said, kind: "number", right: 1 }] }, /belongs inside a lesson/],
    [{ parts: [{ ...said, kind: "choice", right: ["x"], wrong: [{ t: "x", note: "n" }] }] }, /must differ/],
  ])("is refused when it could not be answered: %j", (extra, reason) => {
    expect(why(extra)).toMatch(reason);
  });

  it("is marked right for its own answer and never for a skip, in every real lesson", () => {
    const lessons = loadContent(path.resolve(__dirname, "../../content")).lessons;
    const stepped = lessons.flatMap((lesson) => lesson.exercises.filter((exercise) => exercise.format === "steps").map((exercise) => ({ name: `${lesson.slug}--${exercise.key}`, exercise })));
    for (const { name, exercise } of stepped) {
      const key = { parts: toStepped(exercise as unknown as Stepped, name).parts };
      const right = JSON.stringify(key.parts.map((part) => part.right));
      expect(gradeByRule("steps", right, key, ""), name).toMatchObject({ score: 1 });
      expect(gradeByRule("steps", SKIP, key, ""), name).toMatchObject({ score: 0 });
    }
  });
});

describe("the help a picture gives", () => {
  it("grows after a miss, shrinks after a right answer, and stays between none and all", () => {
    expect([helpAfter(HELP_START, false), helpAfter(HELP_START, true)]).toEqual([HELP.lines, HELP.grid]);
    expect([helpAfter(HELP.solved, false), helpAfter(HELP.none, true)]).toEqual([HELP.solved, HELP.none]);
  });
});
