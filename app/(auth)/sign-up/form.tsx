"use client";

import { PasswordField } from "../PasswordField";
import { GoogleButton } from "../GoogleButton";

import { useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile } from "@/components/Turnstile";
import { useHumanSubmit } from "@/components/useHumanSubmit";
import { BUTTON, INPUT, PRIMARY } from "@/components/ui/styles";

export function SignUpForm() {
  const { token, setToken, busy, error, setError, taken, human, router, submit } = useHumanSubmit();
  const [confirm, setConfirm] = useState(false);
  const onSubmit = submit(
    "/api/auth/sign-up",
    (f) => ({ email: f.get("email"), username: f.get("username"), password: f.get("password") }),
    "Couldn't create that account. Try again.",
    (body) => (body?.needsConfirmation ? setConfirm(true) : router.push("/today")),
  );

  if (confirm)
    return (
      <p role="status" className="flex items-start gap-2">
        <CheckIcon size={20} aria-hidden="true" className="shrink-0" />
        Check your email to confirm your account.
      </p>
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <GoogleButton setError={setError} />
      <p className="text-center text-small text-text-2">or sign up with email</p>
      <div className="grid gap-2">
        <label htmlFor="email" className="text-small font-bold">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={INPUT} />
      </div>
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
      <div className="grid gap-2">
        <label htmlFor="password" className="text-small font-bold">
          Password
        </label>
        <PasswordField autoComplete="new-password" />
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
        {busy ? "Creating your account…" : "Create account"}
      </button>
      {!token && (
        <p id="human-wait" className="text-small text-text-2">
          Create account unlocks when the human check passes.
        </p>
      )}
    </form>
  );
}
