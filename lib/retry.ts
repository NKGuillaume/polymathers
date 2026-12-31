const wait = (delayMs: number) => new Promise<void>((resolve) => setTimeout(resolve, delayMs));

export async function tryTwice<Result>(run: () => Promise<Result>, delayMs: number): Promise<Result> {
  try {
    return await run();
  } catch {
    await wait(delayMs);
    return run();
  }
}
