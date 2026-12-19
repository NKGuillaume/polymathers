"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { browserClient } from "@/lib/supabase/browser";

/** Finishes setup: username (if missing), the browser's time zone and the human check, in one POST to /api/profile. */
export function WelcomeForm({ needUsername }: { needUsername: boolean }) {
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [taken, setTaken] = useState("");
  const human = useRef<TurnstileHandle>(null);
  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token || busy) return; // aria-disabled, not disabled: the button keeps keyboard focus
    const username = needUsername ? new FormData(e.currentTarget).get("username") : undefined;
    setBusy(true);
    setError("");
    setTaken("");
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, turnstileToken: token }),
      });
      if (res.ok) return router.push("/pathways");
      // 400 human check / time zone / username format, 403 invite gate, 409 username taken, 429 too soon or rate limit
      const message = (await res.json().catch(() => null))?.error ?? "Something went wrong. Try again.";
      if (res.status === 409) {
        flushSync(() => setTaken(message));
        document.getElementById("username")?.focus(); // the field error is read through aria-describedby
      }
      else setError(message);
    } catch {
      setError("Couldn't reach Polymathers. Check your connection and try again.");
    }
    human.current?.reset(); // a token is good for one attempt
    setBusy(false);
  }

  async function signOut() {
    await browserClient().auth.signOut({ scope: "local" }); // local: a global sign-out would end the learner's other apps' sessions
    router.replace("/sign-in");
  }

  return (
    <>
      <form onSubmit={submit} className="grid gap-4">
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
              className="w-full rounded-ui border-[1.5px] border-field bg-surface p-3 text-ui"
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
          className="inline-flex min-h-11 w-full items-center justify-center rounded-ui border-[1.5px] border-accent-edge bg-accent px-4 text-small font-semibold text-on-accent transition-transform duration-(--duration) ease-out active:translate-y-px aria-disabled:cursor-not-allowed aria-disabled:opacity-45"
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
        <button type="button" onClick={signOut} className="inline-flex min-h-11 items-center font-semibold text-text underline">
          Sign out
        </button>
      </p>
    </>
  );
}
