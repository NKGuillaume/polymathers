"use client";

import { GoogleLogoIcon } from "@phosphor-icons/react/dist/ssr/GoogleLogo";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { browserClient } from "@/lib/supabase/browser";

export function GoogleButton({ setError }: { setError: (message: string) => void }) {
  async function google() {
    setError("");
    const { error } = await browserClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
    if (error) setError("Couldn't start Google sign-in. Try again.");
  }

  return (
      <button type="button" onClick={google} className={`${BUTTON} ${GHOST} w-full`}>
        <GoogleLogoIcon size={20} aria-hidden="true" />
        Continue with Google
      </button>
  );
}
