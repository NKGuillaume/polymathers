"use client";

import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { SignOutButton } from "@/components/nav/SignOutButton";
import { Turnstile } from "@/components/Turnstile";
import { useHumanSubmit } from "@/components/useHumanSubmit";
import { BUTTON, INPUT, PRIMARY } from "@/components/ui/styles";

/** Finishes setup: username (if missing), the browser's time zone and the human check, in one POST to /api/profile. */
export function WelcomeForm({ needUsername }: { needUsername: boolean }) {
  const { token, setToken, busy, error, taken, human, submit } = useHumanSubmit();
  // 400 human check / time zone / username format, 403 invite gate, 409 username taken, 429 too soon or rate limit
  const onSubmit = submit(
    "/api/profile",
    (f) => ({ username: needUsername ? f.get("username") : undefined, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }),
    "Something went wrong. Try again.",
  );

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-4">
        {needUsername && (
          <div className="grid gap-2">
            <label htmlFor="username" className="text-small font-bold">
              Username
            </label>
            <input
              id="username"
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              minLength={3}
              maxLength={20}
              pattern="[A-Za-z0-9_]+"
              aria-invalid={taken ? true : undefined}
              aria-describedby={taken ? "username-error username-help" : "username-help"}
              className={INPUT}
            />
            {taken && (
              <p id="username-error" className="flex items-start gap-2 text-small">
                <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
                {taken}
              </p>
            )}
            <p id="username-help" className="text-small text-text-2">
              3 to 20 letters, numbers or underscores. You can sign in with it.
            </p>
          </div>
        )}
        <Turnstile ref={human} onToken={setToken} />
        {error && (
          <p role="alert" className="flex items-start gap-2 text-small">
            <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
            {error}
          </p>
        )}
        <button
          type="submit"
          aria-disabled={!token || busy}
          aria-describedby={token ? undefined : "human-wait"}
          className={`${BUTTON} ${PRIMARY} w-full`}
        >
          {busy ? "Saving…" : "Continue"}
        </button>
        {!token && (
          <p id="human-wait" className="text-small text-text-2">
            Continue unlocks when the human check passes.
          </p>
        )}
      </form>
      <p className="mt-8 text-small text-text-2">
        Wrong account?{" "}
        <SignOutButton className="inline-flex min-h-11 items-center font-semibold text-text underline" />
      </p>
    </>
  );
}
