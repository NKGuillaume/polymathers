import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/nav/SignOutButton";
import { RowLink } from "@/components/ui/Pending";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { serverClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "You · Polymathers" };

const LINKS = [
  { label: "Practice", href: "/practice", note: "Random questions from lessons you have started" },
  { label: "Assessments", href: "/assessments", note: "What your recalls and reviews showed" },
  { label: "Library", href: "/library", note: "Where the lessons come from" },
];

export default async function YouPage() {
  const supabase = await serverClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");
  const { data: profile, error } = await supabase.schema("learn").from("profiles").select("username").eq("user_id", user.id).maybeSingle();
  if (error) throw new Error(`profile lookup failed: ${error.message}`);

  return (
    <div className="max-w-(--measure) px-4 py-8 md:px-12 md:py-12">
      <h1 className="text-lesson-title-sm md:text-lesson-title">You</h1>
      <p className="mt-3 text-text-2">
        Signed in as <span className="font-semibold text-text">{profile?.username ?? user.email}</span>
      </p>
      <ul className="mt-6 border-t border-line">
        {LINKS.map(({ label, href, note }) => (
          <li key={href} className="border-b border-line">
            <RowLink href={href} className="grid min-h-11 gap-1 py-3">
              <span className="font-semibold">{label}</span>
              <span className="text-small text-text-2">{note}</span>
            </RowLink>
          </li>
        ))}
      </ul>
      <SignOutButton className={`${BUTTON} ${GHOST} mt-6`} />
    </div>
  );
}
