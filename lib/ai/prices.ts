export const PRICES: Record<string, { in: number; out: number }> = {
  "gpt-6.3-astra": { in: 8, out: 40 },
  "gpt-6.2-astra": { in: 8, out: 40 },
  "gpt-6.1-terra": { in: 1, out: 5 },
  "gpt-6-luna": { in: 0.1, out: 0.5 },
  "gpt-5.4-mini": { in: 0.75, out: 4.5 },
  "gpt-4o-mini": { in: 0.15, out: 0.6 },
  fake: { in: 0, out: 0 },
};

export function centsFor(u: { model: string; inputTokens: number; outputTokens: number }): number {
  const p = PRICES[u.model];
  if (!p) throw new Error(`No price for model ${u.model}`);
  return ((u.inputTokens * p.in + u.outputTokens * p.out) / 1_000_000) * 100;
}
