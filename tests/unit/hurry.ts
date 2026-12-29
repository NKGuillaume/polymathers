import { setTimeout as realPause } from "node:timers/promises";
import { vi } from "vitest";

const STEP_MS = 100;
const REAL_PAUSE_MS = 3;

export const fakeWaits = () => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"], now: Date.now() });

export async function hurry<Result>(work: Promise<Result>): Promise<Result> {
  let isDone = false;
  const finish = () => { isDone = true; };
  work.then(finish, finish);
  while (!isDone) {
    await vi.advanceTimersByTimeAsync(STEP_MS);
    await realPause(REAL_PAUSE_MS);
  }
  return work;
}
