export const PARTS: Record<string, [firstLesson: string, title: string][]> = {
  "data-intensive-applications": [
    ["source-of-truth", "Data systems and requirements"],
    ["shapes-of-data", "Data models, storage and evolution"],
    ["copies-of-data", "Replication and sharding"],
    ["all-or-nothing", "Transactions and isolation"],
    ["when-networks-fail", "Distributed failures, consistency and consensus"],
    ["batches-and-streams", "Batch, streaming and derived data"],
    ["the-best-seller-shelf", "Responsible design and integration"],
  ],
};

export function partsOf<T extends { slug: string }>(pathway: string, lessons: T[]): { title: string; lessons: T[] }[] | null {
  const parts = PARTS[pathway];
  const starts = parts?.map(([slug]) => lessons.findIndex((l) => l.slug === slug));
  if (!starts || starts[0] !== 0 || starts.some((at, i) => i && at <= starts[i - 1])) return null;
  return parts.map(([, title], i) => ({ title, lessons: lessons.slice(starts[i], starts[i + 1]) }));
}
