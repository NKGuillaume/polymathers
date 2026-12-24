import { describe, expect, it } from "vitest";
import { blocking, evidence, nextItem, outcome, type Answer, type EngineInput, type Item } from "@/lib/assess/engine";
import { startRungs, type Past } from "@/lib/assess/level";

const q = (id: string, conceptId: string, stage: Item["stage"], difficulty = 2, format: Item["format"] = "choice"): Item => ({ id, conceptId, stage, format, difficulty });
const bank = [
  q("a-r1", "a", "recall", 1), q("a-r2", "a", "recall"), q("a-r3", "a", "recall", 2, "text"),
  q("a-p1", "a", "apply", 2), q("a-p2", "a", "apply", 3), q("a-p3", "a", "apply", 4),
  q("b-r1", "b", "recall"), q("b-p1", "b", "apply"), q("a-c", "a", "connect", 3),
  q("p-r1", "p", "recall", 1),
];
const input = (o: Partial<EngineInput> = {}): EngineInput => ({ mode: "recall", targets: ["a"], bank, answers: [], prior: {}, start: {}, weak: {}, prereqs: { a: ["p"] }, links: {}, lastSeen: {}, ...o });

function play(score: (item: Item, n: number) => number | null, o: Partial<EngineInput> = {}) {
  const answers: Answer[] = [];
  const asked: string[] = [];
  for (;;) {
    const n = nextItem(input({ ...o, answers }));
    if (!n) break;
    asked.push(n.item.id);
    answers.push({ itemId: n.item.id, score: score(n.item, asked.length) });
    if (asked.length > 30) throw new Error("never ends");
  }
  return { asked, out: outcome(input({ ...o, answers })) };
}

describe("nextItem", () => {
  it("goes recall, harder application, connection when everything is right", () => {
    expect(play(() => 1)).toEqual({ asked: ["a-r1", "a-p3", "a-c"], out: { concepts: { a: "secure" }, connected: true } });
  });
  it("asks a different question of the same kind after a miss, then moves on if it passes", () => {
    expect(play((_, n) => (n === 1 ? 0 : 1)).asked).toEqual(["a-r1", "a-r2", "a-p1", "a-c"]);
  });
  it("two misses make a gap, check the weak prerequisite, and skip the connection", () => {
    const { asked, out } = play((i) => (i.conceptId === "p" ? 1 : 0));
    expect(asked).toEqual(["a-r1", "a-r2", "p-r1"]);
    expect(out).toEqual({ concepts: { a: "gap", p: "secure" }, connected: null });
  });
  it("does not check a prerequisite the learner already knows", () => {
    expect(play(() => 0, { prior: { p: 0.8 } }).asked).toEqual(["a-r1", "a-r2"]);
  });
  it("mixed answers at the apply stage get one more question", () => {
    const { asked, out } = play((_, n) => (n === 2 ? 0 : 1));
    expect(asked).toEqual(["a-r1", "a-p3", "a-p1", "a-p2", "a-c"]);
    expect(out.concepts.a).toBe("secure");
  });
  it("starts where the last meeting ended: higher after a pass, and at the nearest question there is", () => {
    expect(play(() => 1, { start: { a: 2 } }).asked).toEqual(["a-p1", "a-c"]);
    expect(play(() => 1, { start: { a: 5 } }).asked).toEqual(["a-p3", "a-c"]);
    const more = [...bank, q("a-t1", "a", "transfer"), q("a-d1", "a", "distinguish")];
    expect(play(() => 1, { bank: more, start: { a: 4 } }).asked).toEqual(["a-t1", "a-c"]);
    expect(play((_, n) => (n === 1 ? 0 : 1), { bank: more, start: { a: 4 } }).asked).toEqual(["a-t1", "a-d1", "a-p1", "a-c"]);
    expect(play(() => 1, { bank: [q("a-p1", "a", "apply")], start: { a: 1 } }).asked).toEqual(["a-p1"]);
  });
  it("a miss in one setting brings another case in the same setting", () => {
    const cases = (["design", "review", "incident"] as const).flatMap((s) => [1, 2].map((n) => ({ ...q(`a-${s}${n}`, "a", "apply"), setting: s })));
    expect(play((_, n) => (n === 1 ? 0 : 1), { bank: cases, start: { a: 2 }, weak: { a: "review" } }).asked.slice(0, 2)).toEqual(["a-review1", "a-review2"]);
    expect(play((_, n) => (n === 1 ? 0 : 1), { bank: cases, start: { a: 2 } }).asked.slice(0, 2)).toEqual(["a-design1", "a-design2"]);
  });
  it("a review can go up to the connection, and it ends there", () => {
    expect(play(() => 1, { mode: "review", start: { a: 5 } })).toEqual({ asked: ["a-c"], out: { concepts: { a: "secure" }, connected: null } });
    expect(play((i) => (i.id === "a-c" ? 0 : 1), { mode: "review", start: { a: 5 } }).asked).toEqual(["a-c", "a-p1"]);
  });
  const reviews = (own: Item[], meetings: number) => {
    const past: Past[] = [];
    const lastSeen: Record<string, number> = {};
    for (let day = 1; day <= meetings; day++) {
      const { item } = nextItem(input({ mode: "review", bank: own, start: startRungs(past, 0.7), lastSeen }))!;
      past.push({ conceptId: "a", stage: item.stage, score: 1, meeting: `m${day}`, setting: null, helped: false });
      lastSeen[item.id] = day;
    }
    return Object.keys(lastSeen).length === own.length ? past.map((x) => x.stage) : `asked only ${Object.keys(lastSeen)}`;
  };
  it("reviews keep getting harder when a step has no questions, then take turns with the ones seen longest ago", () => {
    const own = [q("a-p1", "a", "apply"), q("a-p2", "a", "apply"), q("a-t1", "a", "transfer"), q("a-c", "a", "connect")];
    expect(reviews(own, 7)).toEqual(["apply", "transfer", "connect", "apply", "apply", "transfer", "connect"]);
    expect(reviews(own.slice(0, 3), 6)).toEqual(["apply", "transfer", "apply", "apply", "transfer", "apply"]);
    expect(reviews(own.slice(0, 2), 4)).toEqual(["apply", "apply", "apply", "apply"]);
  });
  it("a missed step comes back before anything harder", () => {
    const own = [...bank, q("a-d1", "a", "distinguish"), q("a-t1", "a", "transfer")];
    expect(nextItem(input({ mode: "review", bank: own, start: { a: 3 }, lastSeen: { "a-d1": 1 } }))!.item.id).toBe("a-d1");
  });
  describe("a review with nothing harder left on its idea", () => {
    const own = [q("a-p1", "a", "apply"), q("n-r1", "n", "recall"), q("n-p1", "n", "apply"), q("n-t1", "n", "transfer")];
    const stuck = (o: Partial<EngineInput> = {}) => play(() => 1, { mode: "review", bank: own, start: { a: 3, n: 3 }, links: { a: ["n"] }, lastSeen: { "a-p1": 1 }, ...o }).asked;
    it("asks a harder question on a connected idea, then one of its own so its next review can be planned", () => {
      expect(stuck()).toEqual(["n-t1", "a-p1"]);
    });
    it("asks its own harder question first when there is one", () => {
      expect(stuck({ bank: [...own, q("a-t1", "a", "transfer")] })).toEqual(["a-t1"]);
    });
    it("skips a connected idea that is not learned, has nothing new, or is in this review anyway", () => {
      expect(stuck({ start: { a: 3 } })).toEqual(["a-p1"]);
      expect(stuck({ start: { a: 3, n: 2 } })).toEqual(["a-p1"]);
      expect(stuck({ lastSeen: { "a-p1": 1, "n-t1": 2 } })).toEqual(["a-p1"]);
      expect(stuck({ targets: ["a", "n"] }).sort()).toEqual(["a-p1", "n-t1"]);
    });
    it("adds at most three such questions to a review, and still asks about every idea", () => {
      const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
      const many = ids.flatMap((k) => [q(`a${k}-p1`, `a${k}`, "apply"), q(`n${k}-t1`, `n${k}`, "transfer")]);
      const all = Object.fromEntries(ids.flatMap((k) => [[`a${k}`, 3], [`n${k}`, 3]]));
      const { asked } = play(() => 1, { mode: "review", targets: ids.map((k) => `a${k}`), bank: many, start: all, links: Object.fromEntries(ids.map((k) => [`a${k}`, [`n${k}`]])) });
      expect(asked.filter((x) => x.startsWith("n"))).toHaveLength(3);
      expect(asked.filter((x) => x.startsWith("a"))).toHaveLength(10);
    });
    it("carries on when a connected idea, or the idea under review, was removed", () => {
      expect(stuck({ links: { a: ["removed", "n"] }, start: { a: 3, n: 3, removed: 3 } })).toEqual(["n-t1", "a-p1"]);
      expect(stuck({ links: { a: ["removed"] }, start: { a: 3, removed: 3 } })).toEqual(["a-p1"]);
      expect(stuck({ targets: ["removed", "a"], start: { a: 3, n: 3, removed: 3 } })).toEqual(["n-t1", "a-p1"]);
      expect(stuck({ targets: ["removed"] })).toEqual([]);
    });
    it("a miss on the connected idea is noted there, not on the idea under review", () => {
      const { asked, out } = play((x) => (x.id === "n-t1" ? 0 : 1), { mode: "review", bank: own, start: { a: 3, n: 3 }, links: { a: ["n"] }, lastSeen: { "a-p1": 1 } });
      expect(asked).toEqual(["n-t1", "a-p1"]);
      expect(out.concepts).toEqual({ a: "secure", n: "gap" });
    });
  });
  it("a second try goes one step up only when nothing easier is left", () => {
    const own = [q("a-r1", "a", "recall"), q("a-p1", "a", "apply"), q("a-t1", "a", "transfer")];
    expect(play((i) => (i.id === "a-p1" ? 0 : 1), { bank: own }).asked).toEqual(["a-r1", "a-p1", "a-t1"]);
  });
  it("interleaves concepts", () => {
    expect(play(() => 1, { targets: ["a", "b"] }).asked.slice(0, 4)).toEqual(["a-r1", "b-r1", "a-p3", "b-p1"]);
  });
  it("prefers questions never seen, then the ones seen longest ago", () => {
    expect(nextItem(input({ lastSeen: { "a-r1": 5, "a-r2": 3 } }))!.item.id).toBe("a-r3");
    expect(nextItem(input({ lastSeen: { "a-r1": 5, "a-r2": 3, "a-r3": 9 } }))!.item.id).toBe("a-r2");
  });
  it("when grading is down it avoids AI-graded questions and still ends, claiming nothing", () => {
    const { asked, out } = play((i) => (i.format === "text" ? null : 1), { lastSeen: { "a-r1": 2, "a-r2": 1 } });
    expect(asked.slice(0, 2)).toEqual(["a-r3", "a-r2"]);
    expect(out.concepts.a).toBe("secure");
    expect(play(() => null).out).toEqual({ concepts: { a: "unknown" }, connected: null });
  });
  it("review: one application per concept, one more after a miss, no connection", () => {
    expect(play(() => 1, { mode: "review", targets: ["a", "b"] }).asked).toEqual(["a-p1", "b-p1"]);
    expect(play((i) => (i.id === "a-p1" ? 0 : 1), { mode: "review" }).asked).toEqual(["a-p1", "a-p2"]);
  });
  it("always ends, never repeats a question, and never loses a concept, whatever the scores", () => {
    for (let seed = 1; seed <= 500; seed++) {
      let s = seed;
      const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
      const mode = seed % 2 ? "recall" : "review";
      const { asked, out } = play(() => (rnd() < 0.15 ? null : rnd()), { mode, targets: ["a", "b"] });
      expect(new Set(asked).size).toBe(asked.length);
      expect(asked.length).toBeLessThanOrEqual(8);
      expect(Object.keys(out.concepts)).toEqual(expect.arrayContaining(["a", "b"]));
    }
  });
  it("a concept with no questions is unknown, not an error", () => {
    expect(play(() => 1, { targets: ["zzz"] })).toEqual({ asked: [], out: { concepts: { zzz: "unknown" }, connected: null } });
  });
});

describe("blocking", () => {
  const prereqs = { c: ["b"], b: ["a"], x: ["y"], y: ["x"] };
  it("finds gaps the next lesson needs, through other concepts too", () => {
    expect(blocking(["a", "z"], ["c"], prereqs)).toEqual(["a"]);
    expect(blocking(["z"], ["c"], prereqs)).toEqual([]);
  });
  it("survives a cycle", () => expect(blocking(["y"], ["x"], prereqs)).toEqual(["y"]));
});

it("evidence: recall alone can't show mastery, and a miss is never softened", () => {
  expect([evidence(1, "recall"), evidence(1, "apply"), evidence(1, "connect"), evidence(0.2, "recall")]).toEqual([0.7, 0.9, 1, 0.2]);
});
