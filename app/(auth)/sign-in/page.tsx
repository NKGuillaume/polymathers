import type { Metadata } from "next";
import { SignInForm } from "./form";

export const metadata: Metadata = { title: "Sign in · Polymathers" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams; // /auth/callback sends ?error=callback when Google sign-in or an email link fails
  return (
    <main id="main" className="mx-auto w-full max-w-sm px-4 py-12">
      <p className="text-title font-black">Polymathers</p>
      <h1 className="mt-8 mb-2 text-display-sm">Sign in</h1>
      <p className="mb-6 text-text-2">Short, hands-on lessons in computer science, maths and more.</p>
      <SignInForm initialError={error === "callback" ? "Couldn't finish signing you in. If you used an email link, try signing in below." : ""} />
    </main>
  );
}
