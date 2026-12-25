import { describe, expect, it } from "vitest";
import { gradeByRule, SKIP, typedMiss } from "@/lib/assess/rule";
import { FigureSchema } from "@/lib/content/figure";
import { ExerciseSchema } from "@/lib/content/schema";
import { plainCode, toTask } from "@/lib/content/task";

const base = { key: "k", concept: "c", kind: "end_check", dimension: "application", prompt: "p", reference_answer: "Because.", difficulty: 2 };
const parse = (o: object) => ExerciseSchema.safeParse({ ...base, ...o });
const deal = (o: object) => {
  const { data, ...key } = toTask(ExerciseSchema.parse({ ...base, ...o }) as Parameters<typeof toTask>[0], "s");
  return { data, key, at: (text: string) => data.bank.find((t) => t.text === text)!.key };
};
const notes = (format: string, answer: unknown, key: object) => gradeByRule(format, JSON.stringify(answer), key, "")!.grade.misconceptions.join();

const search = {
  format: "blanks", code: true, text: "high = {{mid}}\nlow = {{mid + 1}}", decoys: ["mid - 1"],
  replies: [{ piece: "mid - 1", note: "You skip the answer." }, { piece: "mid", gap: 2, note: "It never ends." }],
};

describe("replies to wrong answers", () => {
  it("answer the exact mistake, and only when it is made", () => {
    const { key, at } = deal(search);
    expect(notes("blanks", [at("mid - 1"), at("mid + 1")], key)).toBe("You skip the answer.");
    expect(notes("blanks", [at("mid + 1"), at("mid")], key)).toBe("It never ends.");
    expect(notes("blanks", key.solution, key)).toBe("");
  });
  it("are never part of what the learner can see before answering", () => {
    expect(JSON.stringify(deal(search).data)).not.toMatch(/skip the answer|never ends/);
  });
  it("cover sort and fix tasks", () => {
    const sort = deal({ format: "sort", groups: { Odd: ["1", "3"], Even: ["2"] }, replies: [{ piece: "2", note: "Two is even." }] });
    expect(notes("sort", sort.key.solution.map((x) => 1 - Number(x)), sort.key)).toBe("Two is even.");
    expect(notes("sort", sort.key.solution, sort.key)).toBe("");
    const fix = deal({ format: "fix", lines: ["a", "b"], wrong: 1, fix: "c", decoys: ["d"], replies: [{ piece: "d", note: "Not d." }] });
    expect(notes("fix", [1, fix.at("d")], fix.key)).toBe("Not d.");
  });
});

describe("ordering with wrong pieces", () => {
  const order = {
    format: "order", items: ["one", "two", "three"], decoys: ["too"],
    replies: [{ piece: "too", note: "Too is also." }, { piece: "three", before: "two", note: "Three waits for two." }],
  };
  it("deals every piece, says how many to use, and grades the pieces placed", () => {
    const { data, key, at } = deal(order);
    expect(data.bank).toHaveLength(4);
    expect(data.use).toBe(3);
    expect(gradeByRule("order", JSON.stringify(["one", "two", "three"].map(at)), key, "")!.score).toBe(1);
    expect(notes("order", ["one", "too", "three"].map(at), key)).toBe("Too is also.");
    expect(notes("order", ["one", "three", "two"].map(at), key)).toBe("Three waits for two.");
    expect(gradeByRule("order", JSON.stringify(["one", "two", "three", "too"].map(at)), key, "")!.score).toBe(0);
  });
  it("never deals the right pieces already in order", () => {
    for (let i = 0; i < 50; i++) {
      const e = ExerciseSchema.parse({ ...base, ...order }) as Parameters<typeof toTask>[0];
      expect(toTask(e, `s${i}`).data.bank.map((t) => t.text).filter((t) => t !== "too")).not.toEqual(order.items);
    }
  });
  it("refuses a wrong piece without a reply", () => {
    expect(parse({ ...order, replies: [] }).success).toBe(false);
    expect(parse({ ...order, replies: [order.replies[0], { piece: "one", before: "two", note: "n" }] }).success).toBe(false);
  });
});

describe("typed gaps", () => {
  const typed = { ...search, typed: true, accept: [[], ["1 + mid"]] };
  const { key, at, data } = deal(typed);
  const grade = (a: string[]) => gradeByRule("blanks", JSON.stringify(a), key, "")!;
  it("accept other spacing and the other right answers of that gap", () => {
    expect(data.typed).toBe(true);
    for (const second of ["=mid + 1", "=mid+1", "=  1+mid "]) expect(grade(["=mid", second]).score).toBe(1);
    expect(grade(["=1 + mid", "=mid + 1"]).score).toBeLessThan(0.7);
    expect(grade(["=Mid", "=mid + 1"]).score).toBeLessThan(0.7);
  });
  it("keep a space that carries meaning", () => {
    expect(plainCode("not in")).toBe("not in");
    expect(plainCode("notin")).not.toBe(plainCode("not in"));
    expect(plainCode("seen[ \u201ca\u201d ]")).toBe(plainCode("seen['a']"));
  });
  it("give two free tries, the second one opening the word bank, then count", () => {
    const wrong = JSON.stringify(["=mid - 1", "=mid + 1"]);
    expect(typedMiss(wrong, key, 0)).toEqual({ wrong: [0], note: "You skip the answer.", bank: false });
    expect(typedMiss(wrong, key, 1)).toMatchObject({ bank: true });
    expect(typedMiss(wrong, key, 2)).toBeNull();
    expect(typedMiss(JSON.stringify(["=mid", "=mid+1"]), key, 0)).toBeNull();
    expect(typedMiss(SKIP, key, 0)).toBeNull();
    for (const tries of [-1, NaN, 0.5]) expect(typedMiss(wrong, key, tries)).toBeNull();
  });
  it("right with the word bank is not yet a pass", () => {
    const r = grade([at("mid"), "=mid + 1"]);
    expect(r.score).toBe(0.6);
    expect(r.grade.misconceptions.join()).toMatch(/word bank/);
  });
  it("survive what a learner might type", () => {
    for (const x of ["=", "=__proto__", "=constructor", "=t0", ""]) expect(grade(["=mid", x]).score, x).toBeLessThan(0.7);
  });
  it("are refused inside a lesson, and when a decoy is also right", () => {
    expect(parse({ ...typed, kind: "check" }).success).toBe(false);
    expect(parse({ ...typed, accept: [["mid-1"], []] }).success).toBe(false);
    expect(parse({ ...typed, replies: [{ piece: "mid", note: "n" }] }).success).toBe(false);
  });
});

describe("typed numbers", () => {
  const prose = { format: "blanks", typed: true, text: "{{5}} and {{five}} and {{mean}}" };
  const { key, data } = deal(prose);
  const right = (a: string[], k = key) => gradeByRule("blanks", JSON.stringify(a), k, "")!.score === 1;
  it("count as digits or as words, from zero to twenty", () => {
    for (const five of ["=5", "=five", "=Five", "= FIVE "]) expect(right([five, five, "=mean"]), five).toBe(true);
    for (const wrong of ["=fife", "=15", "=fifteen", "=five5"]) expect(right([wrong, "=5", "=mean"]), wrong).toBe(false);
    expect(right(["=5", "=5", "=5"])).toBe(false);
    const edges = deal({ ...prose, text: "{{0}} {{20}} {{21}}" }).key;
    expect(right(["=zero", "=twenty", "=21"], edges)).toBe(true);
    expect(right(["=zero", "=twenty", "=twenty one"], edges)).toBe(false);
  });
  it("stay exact in code", () => {
    const code = deal({ ...prose, code: true, text: "a = {{5}}" }).key;
    expect(right(["=five"], code)).toBe(false);
    expect(right(["=5"], code)).toBe(true);
  });
  it("open the number pad only where the answer is written in digits", () => {
    expect(data.digits).toEqual([true, false, false]);
    expect(deal(search).data.digits).toBeUndefined();
    expect(deal({ ...prose, typed: false }).data.digits).toBeUndefined();
  });
  it("cannot be a decoy under another spelling", () => {
    expect(parse({ ...prose, decoys: ["twelve", "Five"] }).success).toBe(false);
    expect(parse({ ...prose, decoys: ["twelve"] }).success).toBe(true);
  });
});

describe("figures to operate", () => {
  const alt = "A bar for each lock shows how long trying every code takes.";
  const frame = (t: string, v: number, top = 100) => ({ t, figure: { kind: "bars", alt, caption: "Time", top, bars: [{ t: "a", v }, { t: "b", v: 1 }] } });
  const explore = (frames: object[], o = {}) => FigureSchema.safeParse({ kind: "explore", alt, caption: "Add dials.", control: "Dials", frames, ...o }).success;
  it("are a row of frames on one scale", () => {
    expect(explore([frame("1", 1), frame("2", 10), frame("3", 100)])).toBe(true);
    expect(explore([frame("1", 1), frame("2", 10), frame("3", 100, 200)])).toBe(false);
    expect(explore([frame("1", 1), frame("2", 10), frame("3", 101)])).toBe(false);
    expect(explore([frame("1", 1), frame("2", 10)])).toBe(false);
    expect(explore([frame("1", 1), frame("2", 10), frame("3", 100)], { start: 3 })).toBe(false);
  });
});
