import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/nav/SignOutButton";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { serverClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "You · Polymathers" };

export default async function YouPage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const { data: profile, error } = await supabase.schema("learn").from("profiles").select("username").eq("user_id", user.id).maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);

  return (
    <div className="max-w-(--measure) px-4 py-12 md:px-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">You</h1>
      <p className="mt-3 text-text-2">
        Signed in as <span className="font-semibold text-text">{profile?.username ?? user.email}</span>
      </p>
      <Link href="/assessments" className="mt-6 flex min-h-11 w-fit items-center font-semibold underline">
        Assessments
      </Link>
      <Link href="/library" className="flex min-h-11 w-fit items-center font-semibold underline">
        Library
      </Link>
      <SignOutButton className={`${BUTTON} ${GHOST} mt-6`} />
    </div>
  );
}
