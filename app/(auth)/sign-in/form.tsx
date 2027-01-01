"use client";

import { PasswordField } from "../PasswordField";
import { GoogleButton } from "../GoogleButton";

import Link from "next/link";

import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile } from "@/components/Turnstile";
import { useHumanSubmit } from "@/components/useHumanSubmit";
import { BUTTON, INPUT, PRIMARY } from "@/components/ui/styles";


export function SignInForm({ returnTo, initialError = "" }: { returnTo: string; initialError?: string }) {
  const { token, setToken, busy, error, setError, human, router, submit } = useHumanSubmit(initialError);
  const onSubmit = submit(
    "/api/auth/password",
    (f) => ({ identifier: f.get("identifier"), password: f.get("password") }),
    "Couldn't sign in. Try again.",
    () => router.push(returnTo),
  );

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-3">
        <div className="grid gap-2">
          <label htmlFor="identifier" className="text-small font-bold">
            Email or username
          </label>
          <input id="identifier" name="identifier" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={INPUT} />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-small font-bold">Password</label>
            <Link prefetch={false} className="inline-flex min-h-11 items-center -my-3 text-small font-semibold underline" href="/forgot-password">Forgot password?</Link>
          </div>
          <PasswordField autoComplete="current-password" />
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
        <p id="human-wait" className="sr-only" hidden={!!token}>
          Sign in unlocks when the human check passes.
        </p>
      </form>
      <div className="my-3 h-px bg-line" />
      <GoogleButton setError={setError} />
      <p className="mt-3 text-small text-text-2">
        New here?{" "}
        <Link href="/sign-up" className="font-semibold text-text underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
