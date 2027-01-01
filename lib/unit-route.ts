const shortRoutes = {
  dsa: new Set([1, 2, 3, 4, 7, 8, 13, 14, 15, 16, 17, 18, 19, 22, 23, 24, 25, 30, 31]),
  systems: new Set([1, 2, 3, 5, 7, 10, 14, 15, 16, 18, 19, 20]),
};

export const checkpointSize = 10;
export const unitCheckpoint = (slug: string) => /^(dsa|systems)-checkpoint-[1-6]$/.test(slug);

export function unitRow(slug: string) {
  if (slug === "needs-and-numbers") return { label: "1", starred: true };
  const lesson = /^(dsa|systems)-(\d\d)-/.exec(slug);
  if (lesson) {
    const number = Number(lesson[2]);
    const route = lesson[1] === "dsa" ? shortRoutes.dsa : shortRoutes.systems;
    return { label: String(number), starred: route.has(number) };
  }
  const activity = /^(dsa|systems)-(incident|checkpoint|capstone)\b/.exec(slug);
  if (activity) return { label: activity[2] === "incident" ? "!" : activity[2] === "checkpoint" ? "?" : "⚑", starred: false };
}
