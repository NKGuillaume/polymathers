import type { Level } from "@/lib/content/schema";

export type MasteryLevel = "New" | "Learning" | "Solid" | "Mastered";
export type ConceptState = { mastery: number | string; evidence_count: number; due: string | null };

const LEVELS: MasteryLevel[] = ["New", "Learning", "Solid", "Mastered"];
const DAY = 86_400_000;

export function masteryLevel(s: ConceptState | undefined): MasteryLevel {
  if (!s || s.evidence_count === 0) return "New";
  const m = Number(s.mastery);
  return m >= 0.85 && s.evidence_count >= 3 ? "Mastered" : m >= 0.6 ? "Solid" : "Learning";
}

export const weakestLevel = (ideas: (ConceptState | undefined)[]): MasteryLevel =>
  LEVELS[ideas.length ? Math.min(...ideas.map((s) => LEVELS.indexOf(masteryLevel(s)))) : 0];

export const fading = (s: ConceptState | undefined, now: Date) => !!s?.due && now.getTime() - Date.parse(s.due) > DAY;

export function explanationLevel(s: ConceptState | undefined): Level {
  if (masteryLevel(s) === "Mastered") return "advanced";
  return s && s.evidence_count >= 2 && Number(s.mastery) < 0.4 ? "beginner" : "intermediate";
}
