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

export const fetchInTime = fetchWithin(LONGEST_WAIT_MS);

export async function settleWithin<T>(work: Promise<T>, longestWaitMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooLate = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(tooLateError(longestWaitMs)), longestWaitMs);
  });
  return Promise.race([work, tooLate]).finally(() => clearTimeout(timer));
}

const REQUEST_TIMEOUT = 408;
const TOO_MANY_REQUESTS = 429;
const FIRST_SERVER_ERROR = 500;
const SERVICE_UNAVAILABLE = 503;
const RENEW_SESSION = "/auth/v1/token?grant_type=refresh_token";
const CHECK_SESSION = "/auth/v1/user";

const isClearAnswer = (reply: Response) =>
  reply.ok ||
  (reply.status < FIRST_SERVER_ERROR &&
    reply.status !== REQUEST_TIMEOUT &&
    reply.status !== TOO_MANY_REQUESTS &&
    (reply.headers.get("content-type") ?? "").includes("json"));

export function fetchForLearner(longestCheckMs = LONGEST_SIGN_IN_CHECK_MS): typeof fetch {
  let failingSince: number | undefined;
  return async (input, init) => {
    const address = input instanceof Request ? input.url : String(input);
    const isRenewal = address.includes(RENEW_SESSION);
    if (!isRenewal && !(address.endsWith(CHECK_SESSION) && (init?.method ?? "GET") === "GET")) return fetchInTime(input, init);

    const startedAt = failingSince ?? Date.now();
    failingSince = startedAt;
    const timeLeftMs = startedAt + longestCheckMs - Date.now();
    if (timeLeftMs <= 0) throw tooLateError(longestCheckMs);
    const reply = await fetchWithin(timeLeftMs)(input, init);
    if (isClearAnswer(reply)) failingSince = undefined;
    else if (isRenewal) return new Response(reply.body, { status: SERVICE_UNAVAILABLE });
    return reply;
  };
}
