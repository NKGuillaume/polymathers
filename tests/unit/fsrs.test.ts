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
});
