"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile } from "@/components/Turnstile";
import { useHumanSubmit } from "@/components/useHumanSubmit";
import { BUTTON, INPUT, PRIMARY } from "@/components/ui/styles";

export function ForgotPasswordForm() {
  const { token, setToken, busy, error, human, submit } = useHumanSubmit();
  const [isSent, setIsSent] = useState(false);
  const onSubmit = submit("/api/auth/forgot-password", (form) => ({ identifier: form.get("identifier") }), "Couldn't send the link. Try again.", () => setIsSent(true));

  if (isSent)
    return (
      <div role="status" className="grid gap-3">
        <p className="flex items-start gap-2 font-semibold">
          <CheckIcon size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
          If you have an account, a link is on its way to your email.
        </p>
        <p>Open the newest one in this same browser. It works once.</p>
        <p className="text-small text-text-2">Nothing there? Check your spam folder, or try again in a few minutes.</p>
        <p>
          <Link href="/sign-in" className="inline-flex min-h-11 items-center font-semibold underline">
            Back to sign in
          </Link>
        </p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <label htmlFor="identifier" className="text-small font-bold">
          Email or username
        </label>
        <input id="identifier" name="identifier" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={INPUT} />
      </div>
      <Turnstile ref={human} onToken={setToken} />
      {error && (
        <p role="alert" className="flex items-start gap-2 text-small">
          <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      )}
      <button type="submit" aria-disabled={!token || busy} aria-describedby={token ? undefined : "human-wait"} className={`${BUTTON} ${PRIMARY} min-h-12 w-full`}>
        {busy ? "Sending…" : "Email me a link"}
      </button>
      {!token && (
        <p id="human-wait" className="text-small text-text-2">
          This unlocks when the human check passes.
        </p>
      )}
      <p>
        <Link href="/sign-in" className="inline-flex min-h-11 items-center text-small font-semibold underline">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
