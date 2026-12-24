type Screen = { kind: "card" | "task"; section: string };
export type Stop = { screen: number; why: "read" | "task" | "again" };
export type Flow = { at: number; stops: Stop[] };

const TURNS = 3;

export function begin(screens: Screen[], from?: string): Flow {
  return {
    at: Math.max(0, screens.findIndex((s) => s.section === from)),
    stops: screens.map((s, screen) => ({ screen, why: s.kind === "card" ? "read" : "task" })),
  };
}

export function answered(flow: Flow, right: boolean): Flow {
  const { screen, why } = flow.stops[flow.at];
  if (right || why === "read" || flow.stops.filter((s) => s.screen === screen).length >= TURNS) return flow;
  return { ...flow, stops: [...flow.stops, { screen, why: "again" }] };
}
