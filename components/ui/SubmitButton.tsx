"use client";

import { useFormStatus } from "react-dom";
import { BUTTON, GHOST, PRIMARY } from "./styles";

/** A form's button: busy while its action runs, and deaf to a second press. */
export function SubmitButton({ children, primary = true, className = "" }: { children: React.ReactNode; primary?: boolean; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" aria-disabled={pending} onClick={(e) => pending && e.preventDefault()} className={`${BUTTON} ${primary ? PRIMARY : GHOST} ${className}`}>
      {pending ? "One moment…" : children}
    </button>
  );
}
