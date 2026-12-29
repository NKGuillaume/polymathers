import type { Metadata } from "next";
import { pathAfterSignIn } from "@/lib/auth/http";
import { SignInForm } from "./form";

export const metadata: Metadata = { title: "Sign in · Polymathers" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string | string[] }> }) {
  const { error, next } = await searchParams;
  return (
    <>
      <h1 className="mb-2 text-display-sm md:text-display">Sign in</h1>
      <p className="mb-6 text-text-2">Short, hands-on lessons in computer science, maths and more.</p>
      <SignInForm returnTo={pathAfterSignIn(next)} initialError={error === "callback" ? "Couldn't finish signing you in. If you used an email link, try signing in below. For a new password, ask for a fresh link and open it in this browser." : ""} />
    </>
  );
}
