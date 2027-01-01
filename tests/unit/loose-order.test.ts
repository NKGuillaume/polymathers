import { describe, expect, it } from "vitest";
import { gradeByRule, parseNumber, rightAnswerTo, SKIP } from "@/lib/assess/rule";
import { ExerciseSchema } from "@/lib/content/schema";
import { checkPart, rightPartFor } from "@/lib/content/step-parts";
import { toStepped, type Stepped } from "@/lib/content/stepped";
import { followsRules, toTask, type Rule } from "@/lib/content/task";

const base = { key: "k", concept: "c", kind: "check", dimension: "application", prompt: "p", reference_answer: "r", difficulty: 2 };
const items = ["Ana reads 5", "Ben reads 5", "Ana saves 6", "Ben saves 6"];
const before: Rule[] = [["Ana reads 5", "Ana saves 6"], ["Ben reads 5", "Ana saves 6"], ["Ana reads 5", "Ben saves 6"], ["Ben reads 5", "Ben saves 6"]];
const race = { format: "order", items, before };
const SEEDS = Array.from({ length: 60 }, (_, i) => `s${i}`);
const RIGHT_ORDERS = 4;

const why = (extra: object) => ExerciseSchema.safeParse({ ...base, ...extra }).error?.issues.map((issue) => issue.message).join() ?? "";
const deal = (extra: object, seed = "s") => {
  const { data, ...key } = toTask(ExerciseSchema.parse({ ...base, ...extra }) as Parameters<typeof toTask>[0], seed);
  return { data, key, at: (text: string) => data.bank.find((piece) => piece.text === text)!.key, text: (piece: string | number) => data.bank.find((one) => one.key === piece)!.text };
};
const choose = (pieces: string[], count: number): string[][] => (count ? pieces.flatMap((piece) => choose(pieces.filter((other) => other !== piece), count - 1).map((rest) => [piece, ...rest])) : [[]]);

describe("an order task with more than one right order", () => {
  it.each([[race], [{ ...race, decoys: ["Ana reads 6"], replies: [{ piece: "Ana reads 6", note: "She read 5." }] }]])("takes exactly the orders that keep to its rules, and shows a wrong one the closest right order", (task) => {
    const { data, key, at, text } = deal(task);
    const right = choose(data.bank.map((piece) => piece.text), items.length).filter((order) => {
      const isRight = order.every((piece) => items.includes(piece)) && followsRules(order, before);
      const answer = JSON.stringify(order.map(at));
      expect(gradeByRule("order", answer, key, "")!.score === 1, order.join()).toBe(isRight);
      const shown = (JSON.parse(rightAnswerTo(answer, key)!) as string[]).map(text);
      expect(shown.toSorted()).toEqual(items.toSorted());
      expect(followsRules(shown, before)).toBe(true);
      if (isRight) expect(shown).toEqual(order);
      return isRight;
    });
    expect(right).toHaveLength(RIGHT_ORDERS);
  });

  it.each([
    [["Ben reads 5", "Ana saves 6", "Ana reads 5", "Ben saves 6"], before, ["Ben reads 5", "Ana reads 5", "Ana saves 6", "Ben saves 6"]],
    [[items[1], items[2], items[3], items[0]], [[items[0], items[1]]] as Rule[], [items[0], items[2], items[3], items[1]]],
  ])("leaves as many pieces as possible where the learner put them", (sent, rules, closest) => {
    const { key, at, text } = deal({ ...race, before: rules });
    expect((JSON.parse(rightAnswerTo(JSON.stringify(sent.map(at)), key)!) as string[]).map(text)).toEqual(closest);
  });

  it("scores a repeated piece, junk and a skip below a pass, and still has a right order to show", () => {
    const { key, at } = deal(race);
    for (const answer of [JSON.stringify([items[0], items[0], items[2], items[3]].map(at)), '["x","x","x","x"]', "[1,2,3,4]", "[]", "", SKIP]) {
      expect(gradeByRule("order", answer, key, "")!.score, answer).toBeLessThan(0.7);
      expect(followsRules((JSON.parse(rightAnswerTo(answer, key)!) as string[]), key.before!), answer).toBe(true);
    }
  });

  it("tells the learner that several orders can be right, never the rules, and never starts in a right order", () => {
    for (const seed of SEEDS) {
      const { data } = deal(race, seed);
      expect(data.isLoose).toBe(true);
      expect(data).not.toHaveProperty("before");
      expect(followsRules(data.bank.map((piece) => piece.text), before)).toBe(false);
    }
    expect(deal({ format: "order", items }).data).not.toHaveProperty("isLoose");
  });

  it("refuses rules that cannot be played", () => {
    expect(why({ ...race, before: [["Ana saves 6", "Ana reads 5"]] })).toMatch(/keep to it/);
    expect(why({ ...race, before: [["Ana reads 5", "Zoe"]] })).toMatch(/names two items/);
    expect(why({ ...race, before: [[items[0], items[0]]] })).toMatch(/keep to it/);
    expect(why({ ...race, before: [[items[0], items[1]], [items[1], items[0]]] })).toMatch(/keep to it/);
    expect(why({ ...race, before: [[items[0], items[1]], [items[1], items[2]], [items[2], items[3]]] })).toMatch(/only one right order/);
    expect(why({ ...race, replies: [{ piece: items[1], before: items[0], note: "No." }] })).toMatch(/must follow another/);
    expect(why({ ...race, before: [[items[0], items[1]], [items[1], items[2]]], replies: [{ piece: items[2], before: items[0], note: "Two steps on." }] })).toBe("");
  });

  it("works the same inside a question in steps", () => {
    const part = { ask: "a", reply: "r", kind: "order", right: items, before };
    const steps = { format: "steps", solved: ["s"], parts: [part] };
    for (const seed of SEEDS) {
      const { data, parts: [key] } = toStepped(ExerciseSchema.parse({ ...base, ...steps }) as unknown as Stepped, seed);
      const bank = data.parts[0].kind === "order" ? data.parts[0].bank : [];
      const text = (piece: string) => bank.find((one) => one.key === piece)!.text;
      expect(followsRules(bank.map((piece) => piece.text), before)).toBe(false);
      for (const order of choose(bank.map((piece) => piece.key), items.length)) {
        const answer = JSON.stringify(order);
        expect(checkPart(key, answer, parseNumber).isRight).toBe(followsRules(order.map(text), before));
        expect(followsRules((JSON.parse(rightPartFor(key, answer)) as string[]).map(text), before)).toBe(true);
      }
    }
    expect(why({ ...steps, parts: [{ ...part, before: [["Ana saves 6", "Ana reads 5"]] }] })).toMatch(/keep to it/);
  });
});
