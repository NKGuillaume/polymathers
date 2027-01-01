"use client";

import Link from "next/link";
import { useState } from "react";
import { browserClient } from "@/lib/supabase/browser";
import { currentUser } from "@/lib/auth/current-user";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import { PasswordField } from "../PasswordField";

export function PasswordUpdate({ email, userId }: { email?: string; userId: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    setBusy(true);
    setError("");
    try {
      const { auth } = browserClient();
      const user = await currentUser({ auth });
      if (user?.id !== userId) return setError("Your session changed. Request a new link.");
      const result = await auth.updateUser({ password });
      if (result.error) return setError(result.error.message);
      setDone(true);
    } catch {
      setError("Couldn’t save your password. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return done ? (
    <>
      <p className="text-display-sm" role="status">Password updated</p>
      <Link href="/today" className={`${BUTTON} ${PRIMARY} mt-5`}>Continue to Today</Link>
    </>
  ) : (
    <form method="post" className="grid gap-4" onSubmit={save}>
      <h1 className="text-display-sm">Choose a new password</h1>
      <p className="wrap-anywhere">{email}</p>
      <label htmlFor="password" className="font-semibold">New password</label>
      <PasswordField autoComplete="new-password" />
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={busy} className={`${BUTTON} ${PRIMARY}`}>{busy ? "Saving…" : "Save password"}</button>
      <Link href="/forgot-password" className="inline-flex min-h-11 items-center underline">Request another link</Link>
    </form>
  );
}
