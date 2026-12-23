type Screen = { kind: "card" | "task"; section: string };
export type Stop = { screen: number; why: "try" | "read" | "task" | "again" };
export type Flow = { at: number; stops: Stop[]; skipped: Stop[] };

const TURNS = 3;

export function begin(screens: Screen[], from?: string): Flow {
  const stops = [...new Set(screens.map((s) => s.section))].flatMap((section): Stop[] => {
    const own = screens.flatMap((s, screen) => (s.section === section ? [{ screen, kind: s.kind }] : []));
    const read = own.filter((s) => s.kind === "card").map((s): Stop => ({ screen: s.screen, why: "read" }));
    const [first, ...rest] = own.filter((s) => s.kind === "task").map((s): Stop => ({ screen: s.screen, why: "task" }));
    return read.length && rest.length ? [{ ...first, why: "try" }, ...read, ...rest] : [...read, ...(first ? [first] : []), ...rest];
  });
  return { at: Math.max(0, stops.findIndex((s) => screens[s.screen].section === from)), stops, skipped: [] };
}

export function answered(flow: Flow, screens: Screen[], right: boolean): Flow {
  const { at, stops } = flow;
  const now = stops[at];
  const section = (s: Stop) => screens[s.screen].section;
  const own = (s: Stop) => section(s) === section(now);
  const done = stops.slice(0, at + 1);
  const ahead = stops.slice(at + 1);
  if (now.why === "try") {
    if (right) return { at, stops: [...done, ...ahead.filter((s) => !(own(s) && s.why === "read"))], skipped: [...flow.skipped, ...ahead.filter((s) => own(s) && s.why === "read")] };
    const read = ahead.filter((s) => own(s) && s.why === "read");
    return { ...flow, stops: [...done, ...read, { screen: now.screen, why: "again" }, ...ahead.filter((s) => !read.includes(s))] };
  }
  if (right || now.why === "read") return flow;
  const again: Stop[] = done.filter((s) => s.screen === now.screen).length < TURNS ? [{ screen: now.screen, why: "again" }] : [];
  const missing = flow.skipped.filter(own);
  if (missing.length) return { at, stops: [...done, ...missing, ...again, ...ahead], skipped: flow.skipped.filter((s) => !own(s)) };
  return { ...flow, stops: [...done, ...ahead, ...again] };
}

export function readAnyway(flow: Flow, screens: Screen[]): Flow {
  const own = flow.skipped.filter((s) => screens[s.screen].section === screens[flow.stops[flow.at].screen].section);
  return { at: flow.at, stops: [...flow.stops.slice(0, flow.at + 1), ...own, ...flow.stops.slice(flow.at + 1)], skipped: flow.skipped.filter((s) => !own.includes(s)) };
}
