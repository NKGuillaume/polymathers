import type { Flow } from "./lesson-flow";

export function ideaProgress(flow: Flow, screens: { section: string }[], before: number[] = []): number[] {
  const ideas = [...new Set(screens.map((s) => s.section))];
  return ideas.map((idea, i) => {
    const own = flow.stops.flatMap((s, at) => (screens[s.screen].section === idea ? [at] : []));
    return Math.max(before[i] ?? 0, own.filter((at) => at < flow.at).length / own.length);
  });
}

export const furthestSection = (sections: string[], reached: string, earlier: string | null): string =>
  earlier !== null && sections.indexOf(earlier) > sections.indexOf(reached) ? earlier : reached;
