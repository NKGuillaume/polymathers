import openings from "./daily.json";
import type { Figure } from "./figure";

export const dailyOpenings = new Map(Object.entries(openings));
export const practicePerSitting = 3;

export function prediction(slug: string): Figure | undefined {
  const item = dailyOpenings.get(slug);
  if (!item) return;
  const answer = { t: item.answer, right: true, note: item.reason };
  const alternative = { t: item.alternative, note: item.reason };
  return {
    kind: "ask",
    caption: item.question,
    alt: "Make a prediction before checking the rule. " + item.question,
    views: [],
    options: item.answerFirst ? [answer, alternative] : [alternative, answer],
    then: item.boundary,
  };
}
