"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";

const INPUT = "w-full rounded-ui border-[1.5px] border-field bg-surface p-3 text-ui";

export function SignUpForm() {
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [taken, setTaken] = useState("");
  const [confirm, setConfirm] = useState(false);
  const human = useRef<TurnstileHandle>(null);
  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token || busy) return; // aria-disabled, not disabled: the button keeps keyboard focus
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    setTaken("");
    try {
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), username: form.get("username"), password: form.get("password"), turnstileToken: token }),
      });
      const body = await res.json().catch(() => null);
      if (res.ok) return body?.needsConfirmation ? setConfirm(true) : router.push("/pathways");
      const message = body?.error ?? "Couldn't create that account. Try again.";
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

  if (confirm)
    return (
      <p role="status" className="flex items-start gap-2">
        <CheckIcon size={20} aria-hidden="true" className="shrink-0" />
        Check your email to confirm your account.
      </p>
    );

  return (
    <form onSubmit={submit} className="grid gap-4">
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
        <input id="password" name="password" type="password" autoComplete="new-password" required className={INPUT} />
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
        className="inline-flex min-h-11 w-full items-center justify-center rounded-ui border-[1.5px] border-accent-edge bg-accent px-4 text-small font-semibold text-on-accent transition-transform duration-(--duration) ease-out active:translate-y-px aria-disabled:cursor-not-allowed aria-disabled:opacity-45"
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
