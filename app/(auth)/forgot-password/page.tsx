"use client";

import Link from "next/link";
import { useState } from "react";
import { Turnstile } from "@/components/Turnstile";
import { useHumanSubmit } from "@/components/useHumanSubmit";
import { BUTTON, INPUT, PRIMARY } from "@/components/ui/styles";

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const { token, busy, error, submit, human, setToken } = useHumanSubmit();
  const send = submit("/api/auth/recover", (form) => ({ email: form.get("email") }), "Couldn’t send the link. Try again.", () => setSent(true));

  return (
    <>
      <h1 className="mb-4 text-display-sm">{sent ? "Check your email" : "Reset your password"}</h1>
      {sent ? (
        <p role="status">If an account matches that address, you’ll receive a reset link. Open the latest link in this browser.</p>
      ) : (
        <form method="post" onSubmit={send} className="grid gap-4">
          <p>Enter your account email. Open the reset link in this browser.</p>
          <label className="grid gap-2 text-small font-semibold">
            Email
            <input name="email" type="email" autoComplete="email" maxLength={254} required className={INPUT} />
          </label>
          <Turnstile ref={human} onToken={setToken} />
          {error && <p role="alert">{error}</p>}
          <button type="submit" aria-disabled={!token || busy} className={`${BUTTON} ${PRIMARY}`}>{busy ? "Sending…" : "Send reset link"}</button>
        </form>
      )}
      <Link className="mt-4 inline-flex min-h-11 items-center font-semibold underline" href="/sign-in">Back to sign in</Link>
    </>
  );
}
