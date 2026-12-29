"use client";

import Link from "next/link";
import { GoogleLogoIcon } from "@phosphor-icons/react/dist/ssr/GoogleLogo";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile } from "@/components/Turnstile";
import { useHumanSubmit } from "@/components/useHumanSubmit";
import { BUTTON, GHOST, INPUT, PRIMARY } from "@/components/ui/styles";
import { browserClient } from "@/lib/supabase/browser";

export function SignInForm({ returnTo, initialError = "" }: { returnTo: string; initialError?: string }) {
  const { token, setToken, busy, error, setError, human, router, submit } = useHumanSubmit(initialError);
  const onSubmit = submit(
    "/api/auth/password",
    (f) => ({ identifier: f.get("identifier"), password: f.get("password") }),
    "Couldn't sign in. Try again.",
    () => router.push(returnTo),
  );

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
      <form onSubmit={onSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <label htmlFor="identifier" className="text-small font-bold">
            Email or username
          </label>
          <input id="identifier" name="identifier" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={INPUT} />
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <label htmlFor="password" className="text-small font-bold">
            Password
          </label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className={`${INPUT} col-span-2`} />
          <Link href="/forgot-password" className="col-start-2 row-start-1 -my-3 inline-flex min-h-11 items-center text-small font-semibold underline">
            Forgot your password?
          </Link>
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
          className={`${BUTTON} ${PRIMARY} min-h-12 w-full`}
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
      <button type="button" onClick={google} className={`${BUTTON} ${GHOST} w-full`}>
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
