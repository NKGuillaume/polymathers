import { describe, expect, it } from "vitest";
import { pick, unspoiled, type PracticeItem } from "@/lib/practice";

const item = (slug: string, concept_id: string) => ({ slug, concept_id });
const pool = ["a1", "a2", "a3", "a4", "b1", "b2", "c1"].map((s) => item(s, s[0]));

describe("practice picker", () => {
  it("repeats nothing until every question has been seen, across batches, then starts a new round", () => {
    for (let run = 0; run < 200; run++) {
      const got: string[] = [];
      for (let seen: string[] = []; got.length < 21; ) {
        const batch = pick(pool, seen, 3);
        seen = batch.seen;
        got.push(...batch.picked.map((q) => q.slug));
      }
      for (const round of [got.slice(0, 7), got.slice(7, 14), got.slice(14, 21)]) expect(new Set(round).size).toBe(7);
      expect(got[7]).not.toBe(got[6]); // not the same question on both sides of the reshuffle
    }
  });
  it("never asks one concept twice in a row in a round where that can be avoided", () => {
    for (let run = 0; run < 200; run++) {
      const got = pick(pool, [], 7).picked.map((q) => q.concept_id); // 4 of 7 are "a": only a?a?a?a works
      for (let i = 1; i < got.length; i++) expect(got[i]).not.toBe(got[i - 1]);
    }
  });
  it("keeps going with one concept, one question or none, and ignores questions that are gone", () => {
    expect(pick([item("a1", "a"), item("a2", "a")], [], 4).picked).toHaveLength(4);
    expect(pick([item("a1", "a")], ["a1"], 2).picked.map((q) => q.slug)).toEqual(["a1", "a1"]);
    expect(pick([], ["gone"], 5).picked).toEqual([]);
    expect(pick([item("a1", "a")], ["gone"], 1).picked).toHaveLength(1);
  });
  it("holds back recall questions until the lesson's recall is finished", () => {
    const q = (kind: string, completed_at: string | null): PracticeItem => ({ ...item("x", "c"), kind, lessons: { slug: "l", title: "L", lesson_progress: [{ completed_at }] } });
    expect(unspoiled(q("check", null))).toBe(true);
    expect(unspoiled(q("end_check", null))).toBe(false);
    expect(unspoiled(q("end_check", "2026-12-01T00:00:00Z"))).toBe(true);
  });
});
