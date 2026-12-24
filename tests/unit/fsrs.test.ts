import { describe, it, expect } from "vitest";
import { ratingForScore, scheduleCard } from "@/lib/review/fsrs";

const now = new Date("2026-12-17T10:00:00Z");

describe("ratingForScore", () => {
  it("maps boundaries", () => {
    expect(ratingForScore(0.39)).toBe("again");
    expect(ratingForScore(0.4)).toBe("hard");
    expect(ratingForScore(0.69)).toBe("hard");
    expect(ratingForScore(0.7)).toBe("good");
    expect(ratingForScore(0.9)).toBe("easy");
  });
});

describe("scheduleCard", () => {
  it("schedules a new card in the future", () => {
    expect(scheduleCard(null, "good", now).due.getTime()).toBeGreaterThan(now.getTime());
  });
  it("again is due before good from the same state", () => {
    const base = scheduleCard(null, "good", now);
    const later = new Date(base.due);
    const again = scheduleCard(base, "again", later);
    const good = scheduleCard(base, "good", later);
    expect(again.due.getTime()).toBeLessThan(good.due.getTime());
  });
  it("accepts a JSON round-tripped card", () => {
    const base = scheduleCard(null, "good", now);
    const revived = JSON.parse(JSON.stringify(base));
    const later = new Date(base.due);
    const next = scheduleCard(revived, "good", later);
    expect(next.due).toBeInstanceOf(Date);
    expect(next.due.getTime()).toBe(scheduleCard(base, "good", later).due.getTime());
  });
  it("counts several right answers in one sitting as one review, but still counts a miss and the answer after it", () => {
    const at = (minutes: number) => new Date(now.getTime() + minutes * 60_000);
    const first = JSON.parse(JSON.stringify(scheduleCard(null, "easy", now)));
    const second = scheduleCard(first, "easy", at(4));
    expect(JSON.parse(JSON.stringify(second))).toEqual(first);
    expect(scheduleCard(second, "easy", second.due).due.getTime()).toBeGreaterThan(second.due.getTime());
    const missed = scheduleCard(second, "again", at(8));
    expect(missed.due.getTime()).toBeLessThan(second.due.getTime());
    expect(scheduleCard(missed, "good", at(8.5)).due.getTime()).toBeGreaterThan(at(60).getTime());
  });
});
