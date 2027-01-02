const shortRoutes = {
  ct: new Set([1, 2, 6, 7, 8, 13, 14, 17, 18, 23]),
  aie: new Set([1, 2, 3, 4, 7, 8, 11, 12, 14, 15, 21, 22, 23, 26, 27, 28, 29, 30, 31]),
  dsa: new Set([1, 2, 3, 4, 7, 8, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25, 30, 31]),
  systems: new Set([1, 2, 3, 5, 7, 10, 14, 15, 16, 18, 19, 20]),
};

export const checkpointSize = 10;
export const unitCheckpoint = (slug: string) => /^(dsa|systems|aie|ct)-checkpoint-[1-6]$/.test(slug);

const originalAiLessons = new Map([
  ["standing-on-big-models", 1],
  ["judges-and-choices", 4],
  ["can-you-trust-the-score", 5],
  ["is-the-judge-fair", 6],
  ["what-the-model-reads", 7],
  ["text-you-can-check", 11],
  ["looking-it-up", 14],
  ["changing-the-model", 20],
  ["models-that-act", 21],
  ["fast-safe-and-learning", 34],
]);

export function unitRow(slug: string) {
  if (slug === "what-is-an-argument") return { label: "1", starred: true };
  if (slug === "evidence-and-fallacies") return { label: "7", starred: true };
  const aiNumber = originalAiLessons.get(slug);
  if (aiNumber) return { label: String(aiNumber), starred: shortRoutes.aie.has(aiNumber) };
  if (slug === "needs-and-numbers") return { label: "1", starred: true };
  const lesson = /^(dsa|systems|aie|ct)-(\d\d)-/.exec(slug);
  if (lesson) {
    const number = Number(lesson[2]);
    const route = shortRoutes[lesson[1] as keyof typeof shortRoutes];
    return { label: String(number), starred: route.has(number) };
  }
  const activity = /^(dsa|systems|aie|ct)-(incident|checkpoint|capstone)\b/.exec(slug);
  if (activity) return { label: activity[2] === "incident" ? "!" : activity[2] === "checkpoint" ? "?" : "⚑", starred: false };
}
