import type { Metadata } from "next";
import { SignInForm } from "./form";

export const metadata: Metadata = { title: "Sign in · Polymathers" };

export default function SignInPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-sm px-4 py-12">
      <p className="text-title font-black">Polymathers</p>
      <h1 className="mt-8 mb-6 text-display-sm">Sign in</h1>
      <SignInForm />
    </main>
  );
}
