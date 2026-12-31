"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { BUTTON, INPUT, PRIMARY } from "@/components/ui/styles";

const NOT_REACHED = "Couldn't reach Polymathers. Check your connection and try again.";

export function NewPasswordForm({ email }: { email: string }) {
  const [state, setState] = useState<"ready" | "saving" | "saved">("ready");
  const [error, setError] = useState("");

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "saving") return;
    const password = new FormData(e.currentTarget).get("password");
    setState("saving");
    setError("");
    try {
      const res = await fetch("/api/auth/new-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (res.ok) return setState("saved");
      const body: { error?: string } | null = await res.json().catch(() => null);
      setError(body?.error ?? "Couldn't save your new password. Try again.");
    } catch {
      setError(NOT_REACHED);
    }
    setState("ready");
  };

  if (state === "saved")
    return (
      <div role="status">
        <p className="flex items-start gap-2 font-semibold">
          <CheckIcon size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
          Your new password is saved, and you&apos;re signed in.
        </p>
        <Link href="/today" className={`${BUTTON} ${PRIMARY} mt-6 min-h-12 w-full`}>
          Go to Today
        </Link>
      </div>
    );

  return (
    <form onSubmit={save} className="grid gap-4">
      <input type="hidden" name="username" autoComplete="username" value={email} readOnly />
      <div className="grid gap-2">
        <label htmlFor="password" className="text-small font-bold">
          New password
        </label>
        <input id="password" name="password" type="password" autoComplete="new-password" required aria-describedby={error ? "password-error" : undefined} aria-invalid={error ? true : undefined} className={INPUT} />
      </div>
      {error && (
        <p id="password-error" role="alert" className="flex items-start gap-2 text-small">
          <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      )}
      <button type="submit" aria-disabled={state === "saving"} className={`${BUTTON} ${PRIMARY} min-h-12 w-full`}>
        {state === "saving" ? "Saving…" : "Save new password"}
      </button>
      <p>
        <Link href="/forgot-password" className="inline-flex min-h-11 items-center text-small font-semibold underline">
          Ask for a new link
        </Link>
      </p>
    </form>
  );
}
