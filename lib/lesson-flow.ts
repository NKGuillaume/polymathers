type Screen = { kind: "card"; section: string } | { kind: "task"; section: string; question: { slug: string }; spares: { slug: string }[] };
export type Stop = { screen: number; why: "read" | "task" | "again"; question?: string };
export type Flow = { at: number; start: number; stops: Stop[]; askedEarlier: string[] };

export function begin(screens: Screen[], from?: string, owed: string[] = [], askedEarlier: string[] = []): Flow {
  const afterLastTried = 1 + screens.findLastIndex((s) => s.kind === "task" && s.section === from && askedEarlier.includes(s.question.slug));
  const at = Math.max(0, screens.findIndex((s) => s.section === from), afterLastTried);
  const stops = screens.map((s, screen): Stop => (s.kind === "card" ? { screen, why: "read" } : { screen, why: "task", question: s.question.slug }));
  const passed = screens.slice(0, at);
  const missedEarlier = owed.map((slug) => passed.findIndex((s) => s.kind === "task" && s.question.slug === slug)).filter((screen) => screen >= 0);
  return missedEarlier.reduce((flow, screen) => ({ ...flow, stops: [...flow.stops, askAgain(flow, screens, screen)] }), { at, start: at, stops, askedEarlier });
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
