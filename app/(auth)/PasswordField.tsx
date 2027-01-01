"use client";

import { useState } from "react";
import { INPUT } from "@/components/ui/styles";

export function PasswordField({ autoComplete }: { autoComplete: "new-password" | "current-password" }) {
  const [visible, setVisible] = useState(false);
  const creating = autoComplete === "new-password";
  return (
    <>
      <div className="relative">
        <input id="password" name="password" aria-describedby={creating ? "password-help" : undefined} type={visible ? "text" : "password"} autoComplete={autoComplete} required className={`${INPUT} pr-20`} />
        <button type="button" aria-controls="password" className="absolute inset-y-0 right-0 px-4 text-small font-semibold underline" onClick={() => setVisible(!visible)}>
          {visible ? "Hide" : "Show"}<span className="sr-only"> password</span>
        </button>
      </div>
      {creating && <p id="password-help" className="text-small text-text-2">We recommend 12 or more characters and a password you haven’t used elsewhere.</p>}
    </>
  );
}
