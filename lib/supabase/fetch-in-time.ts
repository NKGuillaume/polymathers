const LONGEST_WAIT_MS = 10_000;

export function fetchWithin(longestWaitMs: number): typeof fetch {
  return async (input, init) => {
    const tooLate = AbortSignal.timeout(longestWaitMs);
    const signal = init?.signal ? AbortSignal.any([init.signal, tooLate]) : tooLate;
    try {
      return await fetch(input, { ...init, signal });
    } catch (error) {
      if (!tooLate.aborted) throw error;
      throw new DOMException(`no answer within ${longestWaitMs} ms`, "AbortError");
    }
  };
}

export const fetchInTime = fetchWithin(LONGEST_WAIT_MS);
