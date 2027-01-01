export type PathwayRow = { slug: string; title: string; subject: string; lessons: string[]; done: number; enrolled: boolean };

const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const aliases = new Map([
  ["dsa", "data structures algorithms"], ["cs", "computer science"], ["ai", "artificial intelligence"],
  ["swe", "software engineering"], ["maths", "math"], ["sysdesign", "system design"],
]);

export function find(rows: PathwayRow[], text: string): { row: PathwayRow; lesson: string | null }[] | null {
  const words = fold(text).split(/[^\p{L}\p{N}+#]+/u).filter(Boolean).flatMap((word) => (aliases.get(word) ?? word).split(" "));
  if (!words.length) return null;
  const has = (s: string) => {
    const parts = fold(s + (/\bai\b/i.test(s) ? " artificial intelligence" : "")).split(/[^\p{L}\p{N}+#]+/u);
    return words.every((w) => parts.some((p) => p.startsWith(w)));
  };
  const hits = rows.flatMap((row): { row: PathwayRow; lesson: string | null; rank: number }[] => {
    if (has(row.title)) return [{ row, lesson: null, rank: 0 }];
    if (has(`${row.subject} ${row.title}`)) return [{ row, lesson: null, rank: 1 }];
    const lesson = row.lessons.find((l) => has(`${l} ${row.title} ${row.subject}`));
    return lesson ? [{ row, lesson, rank: 2 }] : [];
  });
  return hits.sort((a, b) => a.rank - b.rank).map(({ row, lesson }) => ({ row, lesson }));
}
