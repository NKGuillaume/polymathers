"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { answerTask } from "@/app/(app)/assess-actions";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";

export type Screen =
  | { kind: "card"; section: string; title: string; locator: string; body: React.ReactNode }
  | { kind: "task"; section: string; question: QuestionView };

/** The lesson, one small screen at a time: read a little, do something with it, then sum up. */
export function Player({ slug, title, backHref, readHref, screens, start, recap }: { slug: string; title: string; backHref: string; readHref: string; screens: Screen[]; start: number; recap: React.ReactNode }) {
  const [at, setAt] = useState(start);
  const body = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const screen = screens[at]; // past the last screen: the recap
  const section = screen?.section;

  useEffect(() => {
    if (first.current) first.current = false;
    else {
      window.scrollTo(0, 0);
      body.current?.focus({ preventScroll: true });
    }
  }, [at]);
  useEffect(() => {
    if (section) markSection(slug, section).catch((e) => console.error("progress not saved:", e)); // the lesson goes on without it
  }, [slug, section]);

  const next = () => setAt(at + 1);
  const total = screens.length + 1;
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-4 md:px-6">
      <header className="border-b border-line py-4">
        <div className="flex items-center gap-4">
          <h1 className="min-w-0 flex-1 truncate text-title">{title}</h1>
          <p className="shrink-0 text-small text-text-2 tabular-nums">
            <span className="sr-only">Screen </span>
            {at + 1} / {total}
          </p>
          <Link href={backHref} aria-label="Leave the lesson. Your place is saved." className="grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
            <XIcon size={20} aria-hidden="true" />
          </Link>
        </div>
        <div aria-hidden="true" className="mt-2 flex gap-1">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={`h-2 flex-1 ${i < at ? "bg-text" : i === at ? "bg-accent shadow-[inset_0_0_0_1.5px_var(--accent-edge)]" : "bg-line"}`} />
          ))}
        </div>
      </header>

      <div ref={body} tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {!screen ? (
          recap
        ) : screen.kind === "task" ? (
          <QuestionForm key={screen.question.slug} question={screen.question} submit={(a) => answerTask(screen.question.slug, a)} onNext={next} nextLabel={() => "Continue"} />
        ) : (
          <div className="flex flex-1 flex-col py-8">
            <h2 className="text-heading">{screen.title}</h2>
            <div key={at} className="mt-5 [&_.reading>:last-child]:mb-0">
              {screen.body}
            </div>
            <p className="mt-6">
              <Link href={`${readHref}#s-${screen.section}`} className="inline-flex min-h-11 items-center text-small font-semibold text-text-2 underline">
                Read more or ask the tutor
              </Link>
            </p>
            <div className="sticky bottom-0 mt-auto flex justify-end gap-3 bg-ground py-4 md:static md:mt-4">
              {screens[at - 1]?.kind === "card" && (
                <button type="button" onClick={() => setAt(at - 1)} className={`${BUTTON} ${GHOST}`}>
                  Back
                </button>
              )}
              <button type="button" onClick={next} className={`${BUTTON} ${PRIMARY} min-w-36`}>
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
