const BROWSER_CANT_TELL = "Etc/Unknown";

export function browserTimeZone(): string {
  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  return !timeZone || timeZone === BROWSER_CANT_TELL ? "UTC" : timeZone;
}

export function dayIn(timezone: string | null | undefined, at: Date): string {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: timezone ?? "UTC" }).format(at);
  } catch {
    return at.toISOString().slice(0, 10);
  }
}

export function dueLabel(timezone: string | null | undefined, due: Date, now: Date): string {
  const day = (d: Date) => Date.parse(dayIn(timezone, d)) / 86_400_000;
  const n = day(due) - day(now);
  if (n <= 0) return "today";
  if (n === 1) return "tomorrow";
  const d = new Date(dayIn(timezone, due));
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...(n < 7 ? { weekday: "long" } : { day: "numeric", month: "short" }) }).format(d);
}
