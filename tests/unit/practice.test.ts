import { describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { drawPractice, pick, unspoiled, type PracticeItem } from "@/lib/practice";

const item = (slug: string, concept_id: string) => ({ id: slug, slug, concept_id });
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
      expect(got[7]).not.toBe(got[6]);
    }
  });
  it("never asks one concept twice in a row in a round where that can be avoided", () => {
    for (let run = 0; run < 200; run++) {
      const got = pick(pool, [], 7).picked.map((q) => q.concept_id);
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
    const aCase = { ...q("check", null), slug: "lesson--task--case" };
    expect(unspoiled(aCase)).toBe(false);
    const inCheckpoint = (completed_at: string | null) => ({ ...q("check", completed_at), lessons: { ...q("check", completed_at).lessons, title: "Checkpoint: L" } });
    expect(unspoiled(inCheckpoint(null))).toBe(false);
    expect(unspoiled(inCheckpoint("2026-12-01T00:00:00Z"))).toBe(true);
  });
  const many = ["w", "x", "a", "b", "c", "d", "e", "f"].flatMap((c) => Array.from({ length: 8 }, (_, i) => item(`${c}${i}`, c)));
  const of = (concepts: string) => new Set(many.filter((q) => concepts.includes(q.concept_id)).map((q) => q.id));
  const kinds = (weak: Set<string>, due: Set<string>) => pick(many, [], 10, { weak, due }).picked.map((q) => (weak.has(q.id) ? "weak" : due.has(q.id) ? "due" : "any"));
  it("gives five questions in ten to weak ideas and three to due reviews, evenly spread", () => {
    for (let run = 0; run < 200; run++) {
      expect(kinds(of("wx"), of("abc"))).toEqual(["due", "weak", "any", "weak", "due", "weak", "any", "weak", "due", "weak"]);
      expect(kinds(of("wx"), of(""))).toEqual(["any", "weak", "any", "weak", "any", "weak", "any", "weak", "any", "weak"]);
    }
  });
  it("asks for each due review once in a batch, and gives reviews the turns that weak ideas leave free", () => {
    for (let run = 0; run < 200; run++) {
      const due = pick(many, [], 10, { weak: of(""), due: of("abcd") }).picked.filter((q) => "abcd".includes(q.concept_id));
      expect(due.map((q) => q.concept_id).sort()).toEqual(["a", "b", "c", "d"]);
    }
  });
  it("fills in with other questions when weak ones run out, and with weak ones when there is nothing else", () => {
    const none = new Set<string>();
    const got = pick(pool, [], 7, { weak: new Set(["c1"]), due: none }).picked.map((q) => q.slug);
    expect(got[1]).toBe("c1");
    expect(new Set(got).size).toBe(7);
    expect(new Set(pick(pool, [], 7, { weak: new Set(pool.map((q) => q.id)), due: none }).picked).size).toBe(7);
  });
  const challenges = ["s1", "s2"].map((slug) => item(slug, "new"));
  const slugsOf = (questions: { slug: string }[]) => questions.map((q) => q.slug);
  it("gives one card in ten to a stretch question, without taking turns from weak ideas or due reviews", () => {
    for (let run = 0; run < 200; run++) {
      const { picked } = pick(many, [], 10, { weak: of("wx"), due: of("abc") }, challenges);
      expect(picked.filter((q) => of("wx").has(q.id))).toHaveLength(5);
      expect(picked.filter((q) => of("abc").has(q.id))).toHaveLength(3);
      expect(slugsOf(picked).filter((slug) => slug.startsWith("s"))).toEqual([picked[6].slug]);
    }
  });
  it("shows each stretch question once a round, and never fills other turns with them", () => {
    const first = pick(many, [], 10, undefined, challenges);
    const second = pick(many, first.seen, 10, undefined, challenges);
    const third = pick(many, second.seen, 10, undefined, challenges);
    expect([first.picked[6].slug, second.picked[6].slug].sort()).toEqual(["s1", "s2"]);
    expect(slugsOf(third.picked).filter((slug) => slug.startsWith("s"))).toEqual([]);
    expect(pick([], [], 10, undefined, challenges).picked).toEqual([]);
  });
  it("reaches questions past the database's 1000-row page", async () => {
    const rows = Array.from({ length: 1298 }, (_, i) => ({ ...item(`q${i}`, `c${i % 50}`), kind: "check", lessons: { slug: "l", title: "L", lesson_progress: [{ completed_at: null }] } }));
    const query = (found: typeof rows) => ({
      select: () => query(found), eq: () => query(found), order: () => query(found), not: () => query(found), lt: () => query(found), lte: () => query(found), maybeSingle: () => query(found.slice(0, 1)), overrideTypes: () => query(found),
      in: (col: string, values: string[]) => query(col === "slug" ? found.filter((r) => values.includes(r.slug)) : found),
      range: (from: number, to: number) => query(found.slice(from, to + 1)),
      then: (done: (r: unknown) => unknown) => Promise.resolve({ data: found.slice(0, 1000), error: null }).then(done),
    });
    const db = { schema: () => ({ from: (table: string) => query(table === "exercises" ? rows : []) }) } as unknown as SupabaseClient;
    const { questions } = await drawPractice(db, "u", rows.slice(0, 1000).map((r) => r.slug), 298);
    expect(new Set(questions.map((q) => q.slug))).toEqual(new Set(rows.slice(1000).map((r) => r.slug)));
  });
});
