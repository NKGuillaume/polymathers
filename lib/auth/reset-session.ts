const RESET_LINK_METHOD = "recovery";
const RESET_WINDOW_SECONDS = 60 * 60;
const MS_PER_SECOND = 1000;

type SignInStep = { method?: unknown; timestamp?: unknown };

export function cameFromResetLink(signInSteps: unknown, nowMs = Date.now()): boolean {
  if (!Array.isArray(signInSteps)) return false;
  const oldestAllowed = nowMs / MS_PER_SECOND - RESET_WINDOW_SECONDS;
  return signInSteps.some((step: SignInStep | null) => step?.method === RESET_LINK_METHOD && typeof step.timestamp === "number" && step.timestamp >= oldestAllowed);
}
