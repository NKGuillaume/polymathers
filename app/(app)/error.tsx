"use client";

import Link from "next/link";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { BUTTON, GHOST } from "@/components/ui/styles";

// "Couldn't load · Retry", in ink with the Warning icon (DESIGN.md "States")
export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert" className="px-4 py-12 md:px-12">
      <h1 className="flex items-center gap-2 text-heading">
        <WarningIcon size={24} aria-hidden="true" className="shrink-0" />
        This page didn&apos;t load
      </h1>
      <p className="mt-2 text-text-2">Check your connection, then try again.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className={`${BUTTON} ${GHOST}`}>
          Retry
        </button>
        <Link href="/today" className={`${BUTTON} ${GHOST}`}>
          Go to Today
        </Link>
      </div>
    </div>
  );
}
