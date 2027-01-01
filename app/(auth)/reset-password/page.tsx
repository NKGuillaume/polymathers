import Link from "next/link";
import { serverClient } from "@/lib/supabase/server";
import { currentUser } from "@/lib/auth/current-user";
import { PasswordUpdate } from "./form";

export default async function ResetPassword() {
  const user = await currentUser(await serverClient());
  return user ? (
    <PasswordUpdate email={user.email} userId={user.id} />
  ) : (
    <>
      <h1 className="text-display-sm">Request a fresh link</h1>
      <p className="my-4">Open the latest reset email in the browser where you requested it.</p>
      <Link href="/forgot-password" className="inline-flex min-h-11 items-center underline">Get a new reset link</Link>
    </>
  );
}
