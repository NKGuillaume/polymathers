const TOO_MANY_REQUESTS = 429;
const FIRST_SERVER_FAULT = 500;

export const isBriefFailure = (error: { status?: number } | null) =>
  !!error && (!error.status || error.status === TOO_MANY_REQUESTS || error.status >= FIRST_SERVER_FAULT);
