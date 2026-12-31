import { ALL_PAGES_SEEN, ideaOfPage } from "./lesson-page";

type Screen = { section: string; page: string } & ({ kind: "card" } | { kind: "task"; question: { slug: string }; spares: { slug: string }[] });
export type SavedPlace = { section: string | null; page: string | null };
export type Stop = { screen: number; why: "read" | "task" | "again"; question?: string };
export type Flow = { at: number; start: number; stops: Stop[]; askedEarlier: string[] };

export function begin(screens: Screen[], saved?: SavedPlace, owed: string[] = [], askedEarlier: string[] = []): Flow {
  const at = saved ? returnTo(screens, saved, askedEarlier) : 0;
  const stops = screens.map((s, screen): Stop => (s.kind === "card" ? { screen, why: "read" } : { screen, why: "task", question: s.question.slug }));
  const passed = screens.slice(0, at);
  const missedEarlier = owed.map((slug) => passed.findIndex((s) => s.kind === "task" && s.question.slug === slug)).filter((screen) => screen >= 0);
  return missedEarlier.reduce((flow, screen) => ({ ...flow, stops: [...flow.stops, askAgain(flow, screens, screen)] }), { at, start: at, stops, askedEarlier });
}

function returnTo(screens: Screen[], { section, page }: SavedPlace, askedEarlier: string[]): number {
  const firstOpenTask = screens.findIndex((s) => s.kind === "task" && !askedEarlier.includes(s.question.slug));
  const furthest = firstOpenTask < 0 ? screens.length : firstOpenTask;
  const afterLastAnswer = 1 + screens.slice(0, furthest).findLastIndex((s) => s.kind === "task");
  const samePage = page === ALL_PAGES_SEEN ? screens.length : screens.findIndex((s) => s.page === page);
  const idea = page === null ? section : ideaOfPage(page);
  const savedAt = samePage >= 0 ? samePage : screens.findIndex((s) => s.section === idea);
  return savedAt > furthest ? afterLastAnswer : Math.max(savedAt, afterLastAnswer);
}

export function answered(flow: Flow, screens: Screen[], right: boolean): Flow {
  const { screen, why } = flow.stops[flow.at];
  return right || why === "read" ? flow : { ...flow, stops: [...flow.stops, askAgain(flow, screens, screen)] };
}

function askAgain({ start, stops, askedEarlier }: Flow, screens: Screen[], screen: number): Stop {
  const missed = screens[screen] as Extract<Screen, { kind: "task" }>;
  const asked = [...stops.slice(0, start).map((s) => s.question), ...askedEarlier, ...stops.slice(start).map((s) => s.question)];
  const lastAsked = (slug: string) => asked.lastIndexOf(slug);
  const [leastRecent] = [...missed.spares, missed.question].map((q) => q.slug).toSorted((a, b) => lastAsked(a) - lastAsked(b));
  return { screen, why: "again", question: leastRecent };
}
