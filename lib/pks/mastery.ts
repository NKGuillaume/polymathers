export function nextMastery(prev: number, score: number, evidenceCount: number): number {
  const m = prev + (score - prev) / Math.min(evidenceCount + 1, 5);
  return Math.min(1, Math.max(0, m));
}
