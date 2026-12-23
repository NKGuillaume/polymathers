"use client";

import Link, { useLinkStatus } from "next/link";
import { useFormStatus } from "react-dom";

/** Inside a link or a form's button: while the next page loads, globals.css dims the control that was pressed. */
export function Pending() {
  const link = useLinkStatus().pending;
  const form = useFormStatus().pending;
  return link || form ? <span data-pending hidden /> : null;
}

/** The app's row: a link that answers the press at once, on a list ruled by 1px lines. */
export function RowLink({ className = "", children, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link {...props} className={`rounded-ui px-2 hover:bg-surface-2 ${className}`}>
      {children}
      <Pending />
    </Link>
  );
}
