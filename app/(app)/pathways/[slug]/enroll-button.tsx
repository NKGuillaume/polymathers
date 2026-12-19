"use client";

import { useFormStatus } from "react-dom";
import { BUTTON, PRIMARY } from "@/components/ui/styles";

export function EnrollButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className={`${BUTTON} ${PRIMARY}`}>
      {pending ? "Enrolling…" : "Enrol"}
    </button>
  );
}
