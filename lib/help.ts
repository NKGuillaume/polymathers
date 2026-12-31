import { useSyncExternalStore } from "react";

export const HELP = { none: 0, grid: 1, numbers: 2, lines: 3, solved: 4 } as const;
export const HELP_START = HELP.numbers;
const LEVELS = Object.values(HELP);
const MOST_HELP = Math.max(...LEVELS);

export const helpAfter = (level: number, isRight: boolean) => Math.min(MOST_HELP, Math.max(HELP.none, level + (isRight ? -1 : 1)));

export const HELP_SAYS: Record<number, string> = {
  [HELP.none]: "Fewer lines now: you’re reading arrows well.",
  [HELP.grid]: "No numbers now: count the squares yourself.",
  [HELP.lines]: "Dotted lines are on. They show each place on its own.",
  [HELP.solved]: "Dotted lines are on, and there are steps to follow.",
};

type Visit = { help: number; guesses: Record<string, string> };
const NEW_VISIT: Visit = { help: HELP_START, guesses: {} };

const IN_LESSON = /^\/lesson\/[^/]+$/;
const visits = new Map<string, Visit>();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const visitTo = (page: string | null) => (page && IN_LESSON.test(page) && visits.get(page)) || NEW_VISIT;
function save(page: string | null, change: Partial<Visit>) {
  if (!page || !IN_LESSON.test(page)) return;
  visits.set(page, { ...visitTo(page), ...change });
  for (const listener of listeners) listener();
}

export const forgetVisits = () => visits.clear();
export const noteAnswer = (page: string | null, isRight: boolean) => save(page, { help: helpAfter(visitTo(page).help, isRight) });
export const keepGuess = (page: string | null, key: string, option: string) => save(page, { guesses: { ...visitTo(page).guesses, [key]: option } });
export const useVisit = (page: string | null): Visit => useSyncExternalStore(subscribe, () => visitTo(page), () => NEW_VISIT);
