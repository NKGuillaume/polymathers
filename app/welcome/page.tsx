import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { WelcomeForm } from "./form";

export const metadata: Metadata = { title: "Welcome · Polymathers" };

export default async function WelcomePage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const { data: profile, error } = await supabase
    .schema("learn")
    .from("profiles")
    .select("username, verified_human")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);
  if (profile?.username && profile.verified_human) redirect("/pathways");

  return (
    <main id="main" className="mx-auto w-full max-w-sm px-4 py-12">
      <p className="text-title font-black">Polymathers</p>
      <h1 className="mt-8 mb-2 text-display-sm">Welcome</h1>
      <p className="mb-6 text-text-2">{profile?.username ? "One quick check and you're in." : "Pick a username and you're in."}</p>
      <WelcomeForm needUsername={!profile?.username} />
    </main>
  );
}
