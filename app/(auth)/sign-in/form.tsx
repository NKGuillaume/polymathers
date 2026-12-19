"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { GoogleLogoIcon } from "@phosphor-icons/react/dist/ssr/GoogleLogo";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { browserClient } from "@/lib/supabase/browser";

const INPUT = "w-full rounded-ui border-[1.5px] border-field bg-surface p-3 text-ui";
const BUTTON = "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-ui border-[1.5px] px-4 text-small font-semibold transition-transform duration-(--duration) ease-out active:translate-y-px";

export function SignInForm({ initialError = "" }: { initialError?: string }) {
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError);
  const human = useRef<TurnstileHandle>(null);
  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token || busy) return; // aria-disabled, not disabled: the button keeps keyboard focus
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: form.get("identifier"), password: form.get("password"), turnstileToken: token }),
      });
      if (res.ok) return router.push("/pathways"); // busy stays on while the shell loads
      setError((await res.json().catch(() => null))?.error ?? "Couldn't sign in. Try again.");
    } catch {
      setError("Couldn't reach Polymathers. Check your connection and try again.");
    }
    human.current?.reset(); // a token is good for one attempt
    setBusy(false);
  }

  async function google() {
    setError("");
    const { error } = await browserClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
    if (error) setError("Couldn't start Google sign-in. Try again.");
  }

  return (
    <>
      <form onSubmit={submit} className="grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="identifier" className="text-small font-bold">
            Email or username
          </label>
          <input id="identifier" name="identifier" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={INPUT} />
        </div>
        <div className="grid gap-2">
          <label htmlFor="password" className="text-small font-bold">
            Password
          </label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className={INPUT} />
        </div>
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
          className={`${BUTTON} border-accent-edge bg-accent text-on-accent aria-disabled:cursor-not-allowed aria-disabled:opacity-45`}
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
        {!token && (
          <p id="human-wait" className="text-small text-text-2">
            Sign in unlocks when the human check passes.
          </p>
        )}
      </form>
      <div className="my-6 h-px bg-line" />
      <button type="button" onClick={google} className={`${BUTTON} border-field hover:bg-surface-2`}>
        <GoogleLogoIcon size={20} aria-hidden="true" />
        Continue with Google
      </button>
      <p className="mt-8 text-small text-text-2">
        New here?{" "}
        <Link href="/sign-up" className="font-semibold text-text underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
