import { describe, expect, it } from "vitest";
import { gradeByRule, rightAnswerTo, SKIP } from "@/lib/assess/rule";
import { PASS } from "@/lib/assess/engine";
import { ExerciseSchema } from "@/lib/content/schema";
import { joins, LINKED, NOT_LINKED, pairsOf, toTask } from "@/lib/content/task";
import { lineBetween } from "@/lib/link-lines";

const base = { key: "k", concept: "c", kind: "check", dimension: "application", prompt: "p", reference_answer: "r", difficulty: 2 };
const exams = {
  format: "link",
  items: ["Math", "Physics", "Art", "Music"],
  links: [["Math", "Physics"], ["Art", "Physics"]],
  replies: [{ piece: "Math", to: "Art", note: "Nobody takes both." }, { piece: "Physics", to: "Art", note: "Ben takes both." }],
};
const why = (extra: object) => ExerciseSchema.safeParse({ ...base, ...exams, ...extra }).error?.issues.map((issue) => issue.message).join() ?? "";
const deal = (seed: string, extra: object = {}) => {
  const { data, ...key } = toTask(ExerciseSchema.parse({ ...base, ...exams, ...extra }) as Parameters<typeof toTask>[0], seed);
  const pairs = pairsOf(data.bank.map((piece) => piece.text));
  const draw = (...lines: [string, string][]) => JSON.stringify(pairs.map((pair) => (lines.some(joins(pair)) ? LINKED : NOT_LINKED)));
  return { data, key, pairs, draw };
};
const SEEDS = ["a", "b", "c", "d", "e", "f"];

describe("a link question", () => {
  it.each(SEEDS)("is right with every right line and no other, whichever way it was drawn (%s)", (seed) => {
    const { key, pairs } = deal(seed);
    const isDue = ([one, other]: [string, string]) => (one === "Physics" && ["Math", "Art"].includes(other)) || (other === "Physics" && ["Math", "Art"].includes(one));
    for (let drawn = 0; drawn < 2 ** pairs.length; drawn++) {
      const answer = pairs.map((_, i) => (drawn >> i) & 1);
      const { score } = gradeByRule("link", JSON.stringify(answer), key, "")!;
      if (pairs.every((pair, i) => (answer[i] === LINKED) === isDue(pair))) expect(score).toBe(1);
      else expect(score).toBeLessThan(PASS);
    }
  });

  it("gives more for being closer, and nothing for no right line", () => {
    const { key, draw } = deal("a");
    const score = (...lines: [string, string][]) => gradeByRule("link", draw(...lines), key, "")!.score;
    expect([score(["Physics", "Math"]), score(["Physics", "Math"], ["Math", "Art"]), score(["Math", "Art"]), score()]).toEqual([0.5, 1 / 3, 0, 0]);
  });

  it("replies to a line drawn by mistake and to one left out", () => {
    const { key, draw } = deal("b");
    const said = (...lines: [string, string][]) => gradeByRule("link", draw(...lines), key, "")!.grade.misconceptions.join();
    expect(said(["Math", "Physics"], ["Physics", "Art"], ["Art", "Math"])).toBe("Nobody takes both.");
    expect(said(["Math", "Physics"])).toBe("Ben takes both.");
    expect(said(["Math", "Physics"], ["Physics", "Art"])).toBe("");
  });

  it("scores junk, forged lines and a skip as a miss, and always has the right lines to show", () => {
    const { key } = deal("c");
    for (const answer of ["", "[]", "[1]", "[2,2,2,2,2,2]", '["1","1","1","1","1","1"]', "[1,1,1,1,1,1]", "null", "{}", SKIP]) {
      expect(gradeByRule("link", answer, key, "")!.score, answer).toBeLessThan(PASS);
      expect(rightAnswerTo(answer, key)).toBe(JSON.stringify(key.solution));
    }
  });

  it("never sends the learner the right lines", () => {
    expect(Object.keys(deal("a").data).toSorted()).toEqual(["bank", "code"]);
  });

  it("refuses a question that cannot be answered fairly", () => {
    expect(why({})).toBe("");
    expect(why({ links: [["Math", "Math"]], replies: [] })).toMatch(/two different items/);
    expect(why({ links: [["Math", "Chess"]], replies: [] })).toMatch(/two different items/);
    expect(why({ links: [["Math", "Art"], ["Art", "Math"]] })).toMatch(/linked twice/);
    expect(why({ items: ["Math", "Art", "Art"] })).toMatch(/must differ/);
    expect(why({ links: pairsOf(exams.items) })).toMatch(/does not belong/);
    expect(why({ replies: [{ piece: "Math", to: "Chess", note: "n" }] })).toMatch(/a reply names/);
    expect(why({ items: ["Math", "Physics", "Art", "M".repeat(49)] })).not.toBe("");
  });
});

describe("a line between two cards", () => {
  const field = { left: 100, right: 160, height: 300 };
  const inGap = ({ path, middle }: { path: string; middle: { x: number } }) => [middle.x, ...path.match(/[\d.]+/g)!.filter((_, i) => i % 2 === 0).map(Number)].every((x) => x >= field.left && x <= field.right);
  it("stays in the gap between the columns, so it never runs over a card", () => {
    for (const [from, to] of [[{ x: 100, y: 20 }, { x: 160, y: 280 }], [{ x: 100, y: 20 }, { x: 100, y: 280 }], [{ x: 160, y: 20 }, { x: 160, y: 90 }]]) expect(inGap(lineBetween(from, to, field))).toBe(true);
  });
  it("keeps a bend on its own half, so bends from the two sides never cross", () => {
    const [left, right] = [100, 160].map((x) => lineBetween({ x, y: 0 }, { x, y: 300 }, field).middle.x);
    expect(left).toBeLessThan(right);
  });
  it("bends farther when the cards stand farther apart, so two lines on one side stay apart", () => {
    const near = lineBetween({ x: 100, y: 20 }, { x: 100, y: 90 }, field).middle.x;
    expect(lineBetween({ x: 100, y: 20 }, { x: 100, y: 280 }, field).middle.x).toBeGreaterThan(near);
  });
});
