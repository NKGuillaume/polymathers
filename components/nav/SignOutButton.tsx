"use client";

import { useRouter } from "next/navigation";
import { browserClient } from "@/lib/supabase/browser";

export function SignOutButton({ className }: { className: string }) {
  const router = useRouter();
  async function signOut() {
    await browserClient().auth.signOut({ scope: "local" });
    router.replace("/sign-in");
  }
  return (
    <button type="button" onClick={signOut} className={className}>
      Sign out
    </button>
  );
}
