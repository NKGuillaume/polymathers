/** The learner's calendar day as YYYY-MM-DD. A stored zone the runtime doesn't know falls back to UTC. */
export function dayIn(timezone: string | null | undefined, at: Date): string {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: timezone ?? "UTC" }).format(at);
  } catch {
    return at.toISOString().slice(0, 10);
  }
}

/** "today", "tomorrow", a weekday within the week, else "3 Jan". */
export function dueLabel(timezone: string | null | undefined, due: Date, now: Date): string {
  const day = (d: Date) => Date.parse(dayIn(timezone, d)) / 86_400_000;
  const n = day(due) - day(now);
  if (n <= 0) return "today";
  if (n === 1) return "tomorrow";
  // the calendar day is already the learner's own, so format it as UTC
  const d = new Date(dayIn(timezone, due));
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...(n < 7 ? { weekday: "long" } : { day: "numeric", month: "short" }) }).format(d);
}
