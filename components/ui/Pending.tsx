"use client";

import Link, { useLinkStatus } from "next/link";
import { useFormStatus } from "react-dom";

export function Pending() {
  const link = useLinkStatus().pending;
  const form = useFormStatus().pending;
  return link || form ? <span data-pending hidden /> : null;
}

export function RowLink({ className = "", children, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={`rounded-ui px-2 hover:bg-surface-2 ${className}`}>
      {children}
      <Pending />
    </Link>
  );
}
