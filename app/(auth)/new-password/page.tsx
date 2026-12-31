import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cameFromResetLink } from "@/lib/auth/reset-session";
import { serverClient } from "@/lib/supabase/server";
import { NewPasswordForm } from "./form";

export const metadata: Metadata = { title: "Set a new password · Polymathers" };

export default async function NewPasswordPage() {
  const supabase = await serverClient();
  const [{ data }, { data: token }] = await Promise.all([supabase.auth.getUser(), supabase.auth.getClaims()]);
  if (!data.user || !cameFromResetLink(token?.claims.amr)) redirect("/forgot-password");
  return (
    <>
      <h1 className="mb-2 text-display-sm text-balance">Set a new password</h1>
      <p className="mb-6 text-text-2">
        For <span className="font-semibold wrap-anywhere text-text">{data.user.email}</span>. Any other device you&apos;re signed in on will ask for it.
      </p>
      <NewPasswordForm email={data.user.email ?? ""} />
    </>
  );
}
