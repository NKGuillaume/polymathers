"use client";

import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { BUTTON, GHOST } from "@/components/ui/styles";

// Issue 4: "This lesson didn't load · Retry", in ink with the Warning icon (DESIGN.md "States")
export default function LessonError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 px-4 py-12 md:px-12">
      <WarningIcon size={20} aria-hidden="true" />
      <p className="text-ui">
        This lesson didn&apos;t load <span aria-hidden="true">·</span>
      </p>
      <button type="button" onClick={() => retry()} className={`${BUTTON} ${GHOST}`}>
        Retry
      </button>
    </div>
  );
}
