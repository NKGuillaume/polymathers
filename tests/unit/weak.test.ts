import { describe, expect, it } from "vitest";
import { weakQuestions, type Answered } from "@/lib/weak";

const pool = ["a1", "a2", "a3", "b1"].map((id) => ({ id, concept_id: id[0] }));
const utc = (at: string) => at.slice(0, 10);
const at = (day: number, id: string, score: number, more: Partial<Answered> = {}): Answered => ({ exercise_id: id, concept_id: id[0], score, practice: true, helped: false, created_at: `2026-12-${String(day).padStart(2, "0")}T12:00:00Z`, ...more });
const weak = (answers: Answered[], today = 20) => [...weakQuestions(pool, answers, utc, `2026-12-${today}`)].sort();

describe("weak ideas", () => {
  it("brings back an idea that was missed, and no other", () => {
    expect(weak([])).toEqual([]);
    expect(weak([at(1, "a1", 0), at(1, "b1", 1)])).toEqual(["a1", "a2", "a3"]);
    expect(weak([at(1, "a1", 0, { practice: false })])).toEqual(["a1", "a2", "a3"]);
  });
  it("lets it go after two different questions solved cold on two days", () => {
    const one = [at(1, "a1", 0), at(2, "a2", 1)];
    expect(weak(one)).toEqual(["a1", "a3"]);
    expect(weak([...one, at(3, "a3", 1)])).toEqual([]);
  });
  it("does not count a second solve on the same day, or of the same question", () => {
    const one = [at(1, "a1", 0), at(2, "a2", 1)];
    expect(weak([...one, at(2, "a3", 1)])).toEqual(["a1", "a3"]);
    expect(weak([...one, at(3, "a2", 1)])).toEqual(["a1", "a3"]);
  });
  it("rests for the day once it has been solved cold", () => {
    expect(weak([at(1, "a1", 0), at(20, "a2", 1)])).toEqual([]);
    expect(weak([at(1, "a1", 0), at(20, "a2", 1)], 21)).toEqual(["a1", "a3"]);
  });
  it("does not count a solve with help, or one outside practice", () => {
    const other = [at(1, "a1", 0), at(2, "a2", 1)];
    expect(weak([...other, at(3, "a3", 1, { helped: true })])).toEqual(["a1", "a3"]);
    expect(weak([...other, at(3, "a3", 1, { practice: false })])).toEqual(["a1", "a3"]);
  });
  it("starts the count again after another miss", () => {
    expect(weak([at(1, "a1", 0), at(2, "a2", 1), at(3, "a3", 0.6), at(4, "a1", 1)])).toEqual(["a2", "a3"]);
  });
  it("accepts the same question twice when the idea has only one", () => {
    expect(weak([at(1, "b1", 0), at(2, "b1", 1)])).toEqual(["b1"]);
    expect(weak([at(1, "b1", 0), at(2, "b1", 1), at(3, "b1", 1)])).toEqual([]);
  });
  it("reads answers in the order they were given", () => {
    expect(weak([at(3, "a3", 1), at(2, "a2", 1), at(1, "a1", 0)])).toEqual([]);
  });
});
