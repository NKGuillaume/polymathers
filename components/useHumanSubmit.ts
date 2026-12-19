"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { TurnstileHandle } from "@/components/Turnstile";

type Body = { error?: string; needsConfirmation?: boolean } | null;

/**
 * State and submit handler shared by the sign-in, sign-up and welcome forms: one JSON POST carrying the human-check
 * token. A 409 is the username field's error (focused, read through aria-describedby); any other failure is the alert.
 */
export function useHumanSubmit(initialError = "") {
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError);
  const [taken, setTaken] = useState("");
  const human = useRef<TurnstileHandle>(null);
  const router = useRouter();

  const submit =
    (url: string, fields: (form: FormData) => object, fallback: string, onOk: (body: Body) => void = () => router.push("/pathways")) =>
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!token || busy) return;
      const form = new FormData(e.currentTarget);
      setBusy(true);
      setError("");
      setTaken("");
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...fields(form), turnstileToken: token }),
        });
        const body: Body = await res.json().catch(() => null);
        if (res.ok) return onOk(body); // busy stays on while the next page loads
        const message = body?.error ?? fallback;
        if (res.status === 409) {
          flushSync(() => setTaken(message));
          document.getElementById("username")?.focus();
        } else setError(message);
      } catch {
        setError("Couldn't reach Polymathers. Check your connection and try again.");
      }
      human.current?.reset();
      setBusy(false);
    };

  return { token, setToken, busy, error, setError, taken, human, router, submit };
}
