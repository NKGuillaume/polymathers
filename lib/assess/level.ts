import type { Stage } from "@/lib/content/schema";

export const LADDER: Stage[] = ["recall", "apply", "distinguish", "transfer", "connect"];
export const rung = (s: Stage) => LADDER.indexOf(s) + 1;

export type Past = { conceptId: string; stage: Stage; score: number; meeting: string | null; setting: string | null; helped: boolean; testOut?: boolean };

export function nextRung(past: Past[], pass: number): number | undefined {
  const last = past.at(-1);
  if (!last) return undefined;
  if (last.score >= pass) return Math.min(rung(last.stage) + (last.helped ? 0 : 1), LADDER.length);
  if (last.testOut) return 1;
  const misses = past.filter((p) => p.meeting === last.meeting && p.score < pass).length;
  return Math.max(1, rung(last.stage) - (misses > 1 ? 1 : 0));
}

export function weakSettings(past: Past[], pass: number): Record<string, string> {
  const by = Map.groupBy(past.filter((p) => p.setting), (p) => `${p.conceptId} ${p.setting}`);
  const missed = [...by.values()].map((own) => own.at(-1)!).filter((p) => p.score < pass);
  return Object.fromEntries(missed.map((p) => [p.conceptId, p.setting!]));
}

export function startRungs(past: Past[], pass: number): Record<string, number> {
  const by = Map.groupBy(past, (p) => p.conceptId);
  return Object.fromEntries([...by].map(([c, own]) => [c, nextRung(own, pass)!]));
}
