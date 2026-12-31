import type { Metadata } from "next";
import { ForgotPasswordForm } from "./form";

export const metadata: Metadata = { title: "Forgot your password? · Polymathers" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="mb-2 text-display-sm text-balance">Forgot your password?</h1>
      <p className="mb-6 text-text-2">We&apos;ll email you a link to set a new one. Your progress is safe.</p>
      <ForgotPasswordForm />
    </>
  );
}
