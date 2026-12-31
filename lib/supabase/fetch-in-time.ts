const LONGEST_WAIT_MS = 10_000;
export const LONGEST_SIGN_IN_CHECK_MS = 5_000;

const tooLateError = (longestWaitMs: number) => new DOMException(`no answer within ${longestWaitMs} ms`, "AbortError");

export function fetchWithin(longestWaitMs: number): typeof fetch {
  return async (input, init) => {
    const tooLate = AbortSignal.timeout(longestWaitMs);
    const signal = init?.signal ? AbortSignal.any([init.signal, tooLate]) : tooLate;
    try {
      return await fetch(input, { ...init, signal });
    } catch (error) {
      if (!tooLate.aborted) throw error;
      throw tooLateError(longestWaitMs);
    }
  };
}

const FAULT = 500;
const SERVICE_UNAVAILABLE = 503;
const WORTH_ANOTHER_TRY = [SERVICE_UNAVAILABLE, 520];
const QUICK_FAULT_MS = 2_000;
const RETRY_HEADER = "x-retry-count";

const withStatus = (reply: Response, status: number) => new Response(reply.body, { status });

export function fetchRetriedOnce(longestWaitMs = LONGEST_WAIT_MS, quickFaultMs = QUICK_FAULT_MS): typeof fetch {
  const fetchOnce = fetchWithin(longestWaitMs);
  return async (input, init) => {
    const startedAt = Date.now();
    const reply = await fetchOnce(input, init);
    if (!WORTH_ANOTHER_TRY.includes(reply.status)) return reply;
    const isRetry = new Headers(init?.headers).has(RETRY_HEADER);
    const isSlow = Date.now() - startedAt > quickFaultMs;
    return withStatus(reply, isRetry || isSlow ? FAULT : reply.status);
  };
}

export const fetchInTime = fetchRetriedOnce();

export async function settleWithin<T>(work: Promise<T>, longestWaitMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooLate = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(tooLateError(longestWaitMs)), longestWaitMs);
  });
  return Promise.race([work, tooLate]).finally(() => clearTimeout(timer));
}

const RENEW_SESSION = "/auth/v1/token?grant_type=refresh_token";
const CHECK_SESSION = "/auth/v1/user";
const REFUSALS = [400, 401, 403];

async function isRefusal(reply: Response): Promise<boolean> {
  if (!REFUSALS.includes(reply.status)) return false;
  const reason = await reply.clone().json().catch(() => null);
  return [reason?.error_code, reason?.code].some((code) => typeof code === "string");
}

export function fetchForLearner(longestCheckMs = LONGEST_SIGN_IN_CHECK_MS): typeof fetch {
  let failingSince: number | undefined;
  return async (input, init) => {
    const address = input instanceof Request ? input.url : String(input);
    const isCheck = address.includes(RENEW_SESSION) || (address.endsWith(CHECK_SESSION) && (init?.method ?? "GET") === "GET");
    if (!isCheck) return fetchInTime(input, init);

    const startedAt = failingSince ?? Date.now();
    failingSince = startedAt;
    const timeLeftMs = startedAt + longestCheckMs - Date.now();
    if (timeLeftMs <= 0) throw tooLateError(longestCheckMs);
    const reply = await fetchWithin(timeLeftMs)(input, init);
    if (!reply.ok && !(await isRefusal(reply))) return withStatus(reply, SERVICE_UNAVAILABLE);
    failingSince = undefined;
    return reply;
  };
}
