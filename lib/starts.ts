export const STARTS: Record<string, string> = {
  "programming-foundations": "Read code and say what it will do. No experience needed.",
  "how-ai-works": "What search, learning and language models do.",
  "how-to-prove-it": "Read and write proofs. Useful in maths and computer science.",
};

export function starts<T extends { slug: string }>(rows: T[]): T[] {
  const known = Object.keys(STARTS).flatMap((s) => rows.find((r) => r.slug === s) ?? []);
  return known.length ? known : rows.slice(0, 3);
}
