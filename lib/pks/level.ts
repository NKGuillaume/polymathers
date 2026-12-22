import type { Level } from "@/lib/content/schema";

export type MasteryLevel = "New" | "Learning" | "Solid" | "Mastered";
export type ConceptState = { mastery: number | string; evidence_count: number; due: string | null };

const DAY = 86_400_000;

/** The learner-facing level (GLOSSARY "Mastery level"). Mastered needs several answers, not one lucky one. */
export function masteryLevel(s: ConceptState | undefined): MasteryLevel {
  if (!s || s.evidence_count === 0) return "New";
  const m = Number(s.mastery);
  return m >= 0.85 && s.evidence_count >= 3 ? "Mastered" : m >= 0.6 ? "Solid" : "Learning";
}

/** Overdue by more than a day: the learner is probably starting to forget it. */
export const fading = (s: ConceptState | undefined, now: Date) => !!s?.due && now.getTime() - Date.parse(s.due) > DAY;

/** Which written explanation to open with. The learner can always pick another. */
export function explanationLevel(s: ConceptState | undefined): Level {
  const l = masteryLevel(s);
  return l === "New" || l === "Learning" ? "beginner" : l === "Solid" ? "intermediate" : "advanced";
}
