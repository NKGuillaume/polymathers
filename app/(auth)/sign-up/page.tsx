import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { serverEnv } from "@/lib/env";
import { SignUpForm } from "./form";

export const metadata: Metadata = { title: "Create an account · Polymathers" };

export default async function SignUpPage() {
  await connection(); // SIGNUPS_OPEN is read per request, never baked in at build
  const open = serverEnv().SIGNUPS_OPEN;
  return (
    <>
      {open ? (
        <>
          <h1 className="mb-2 text-display-sm md:text-display">Create an account</h1>
          <p className="mb-6 text-text-2">Short, hands-on lessons in computer science, maths and more.</p>
          <SignUpForm />
        </>
      ) : (
        <>
          <h1 className="mb-2 text-display-sm md:text-display">Sign-ups open soon</h1>
          <p className="text-text-2">New accounts are paused for now.</p>
        </>
      )}
      <p className="mt-8 text-small text-text-2">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-text underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
