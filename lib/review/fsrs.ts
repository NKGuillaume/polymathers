import { fsrs, createEmptyCard, Rating as R, State, type Card, type Grade } from "ts-fsrs";

export type Rating = "again" | "hard" | "good" | "easy";

export function ratingForScore(score: number): Rating {
  return score < 0.4 ? "again" : score < 0.7 ? "hard" : score < 0.9 ? "good" : "easy";
}

const GRADE: Record<Rating, Grade> = { again: R.Again, hard: R.Hard, good: R.Good, easy: R.Easy };
const scheduler = fsrs();
const SITTING_MS = 12 * 60 * 60 * 1000;

export function scheduleCard(prev: Card | null, rating: Rating, now: Date): Card {
  const card: Card = prev
    ? {
        ...prev,
        due: new Date(prev.due),
        last_review: prev.last_review ? new Date(prev.last_review) : undefined,
      }
    : createEmptyCard(now);
  const sameSitting = card.state === State.Review && card.last_review && now.getTime() - card.last_review.getTime() < SITTING_MS;
  if (sameSitting && (rating === "good" || rating === "easy")) return card;
  return scheduler.next(card, now, GRADE[rating]).card;
}
