"use client";

import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase/browser";

export function SignOutButton({ className }: { className: string }) {
  const router = useRouter();
  async function signOut() {
    await browserClient().auth.signOut({ scope: "local" }); // local: a global sign-out would end the learner's other apps' sessions
    router.replace("/sign-in");
  }
  return (
    <button type="button" onClick={signOut} className={className}>
      Sign out
    </button>
  );
}
