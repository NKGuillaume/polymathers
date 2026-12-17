import { fsrs, createEmptyCard, Rating as R, type Card, type Grade } from "ts-fsrs";

export type Rating = "again" | "hard" | "good" | "easy";

export function ratingForScore(score: number): Rating {
  return score < 0.4 ? "again" : score < 0.7 ? "hard" : score < 0.9 ? "good" : "easy";
}

const GRADE: Record<Rating, Grade> = { again: R.Again, hard: R.Hard, good: R.Good, easy: R.Easy };
const scheduler = fsrs();

export function scheduleCard(prev: Card | null, rating: Rating, now: Date): Card {
  // JSON-stored cards come back with ISO strings for dates; revive them.
  const card: Card = prev
    ? {
        ...prev,
        due: new Date(prev.due),
        last_review: prev.last_review ? new Date(prev.last_review) : undefined,
      }
    : createEmptyCard(now);
  return scheduler.next(card, now, GRADE[rating]).card;
}
