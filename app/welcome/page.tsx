import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthFrame } from "@/components/AuthFrame";
import { currentUser } from "@/lib/auth/current-user";
import { serverClient } from "@/lib/supabase/server";
import { WelcomeForm } from "./form";

export const metadata: Metadata = { title: "Welcome · Polymathers" };

export default async function WelcomePage() {
  const supabase = await serverClient();
  const user = await currentUser(supabase);
  if (!user) redirect("/sign-in");
  const { data: profile, error } = await supabase
    .schema("learn")
    .from("profiles")
    .select("username, verified_human")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);
  if (profile?.username && profile.verified_human) redirect("/today");

  return (
    <AuthFrame>
      <h1 className="mb-2 text-display-sm md:text-display">Welcome</h1>
      <p className="mb-6 text-text-2">{profile?.username ? "One quick check and you're in." : "Pick a username and you're in."}</p>
      <WelcomeForm needUsername={!profile?.username} />
    </AuthFrame>
  );
}
