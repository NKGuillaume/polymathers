import type { Flow } from "./lesson-flow";

export type LessonProgress = { page: number | null; pages: number; finished: number; missedLeft: number };

export function lessonProgress({ at, stops }: Flow, pages: number): LessonProgress {
  const lastStopOf = new Map(stops.map((stop, i) => [stop.screen, i]));
  const stop = stops[at];
  return {
    page: stop && stop.why !== "again" ? stop.screen + 1 : null,
    pages,
    finished: [...lastStopOf.values()].filter((lastStop) => lastStop < at).length,
    missedLeft: new Set(stops.slice(at).flatMap(({ why, screen }) => (why === "again" ? [screen] : []))).size,
  };
}

export function progressInWords({ page, pages, missedLeft }: LessonProgress): string {
  if (page !== null) return `Page ${page} of ${pages}`;
  if (!missedLeft) return "Recap";
  return missedLeft === 1 ? "1 missed question left" : `${missedLeft} missed questions left`;
}

export const furthestSection = (sections: string[], reached: string, earlier: string | null): string =>
  earlier !== null && sections.indexOf(earlier) > sections.indexOf(reached) ? earlier : reached;
