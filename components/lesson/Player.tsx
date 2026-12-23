"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { answerTask } from "@/app/(app)/assess-actions";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { BAR, BUTTON, GHOST, ONWARD, PRIMARY } from "@/components/ui/styles";

export type Screen =
  | { kind: "card"; section: string; title: string; locator: string; body: React.ReactNode }
  | { kind: "task"; section: string; question: QuestionView };

/** The lesson, one small screen at a time: read a little, do something with it, then sum up. */
export function Player({ slug, title, backHref, readHref, screens, start, recap }: { slug: string; title: string; backHref: string; readHref: string; screens: Screen[]; start: number; recap: React.ReactNode }) {
  const [{ at, from }, setPlace] = useState<{ at: number; from?: "next" | "back" }>({ at: start }); // from: which way the last move went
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

  const next = () => setPlace({ at: at + 1, from: "next" });
  const canGoBack = screens[at - 1]?.kind === "card";
  const previous = () => setPlace({ at: at - 1, from: "back" });
  const onCard = screen?.kind === "card";
  // reading by keyboard: Enter or the right arrow goes on, the left arrow goes back
  useEffect(() => {
    if (!onCard) return;
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if ((e.target as Element).closest("a, button, input, pre, [role=region]")) return; // it has its own use for the key
      if (e.key === "Enter" || e.key === "ArrowRight") setPlace({ at: at + 1, from: "next" });
      else if (e.key === "ArrowLeft" && canGoBack) setPlace({ at: at - 1, from: "back" });
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [at, onCard, canGoBack]);

  const total = screens.length + 1;
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-4 md:min-h-[min(100dvh,760px)] md:px-6">
      <header className="sticky top-0 z-5 -mx-4 bg-ground px-4 pt-2 pb-3 md:-mx-6 md:px-6 md:pt-4">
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
        <div aria-hidden="true" className="mt-1 flex gap-1">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={`h-2 flex-1 ${i < at ? "bg-text" : i === at ? "bg-accent shadow-[inset_0_0_0_1.5px_var(--accent-edge)]" : "bg-line"}`} />
          ))}
        </div>
      </header>

      <div ref={body} tabIndex={-1} data-screen={from} className="flex flex-1 flex-col outline-none">
        {!screen ? (
          recap
        ) : screen.kind === "task" ? (
          <QuestionForm key={screen.question.slug} question={screen.question} submit={(a) => answerTask(screen.question.slug, a)} onNext={next} nextLabel={() => "Continue"} />
        ) : (
          <div key={at} className="flex flex-1 flex-col pt-6 md:pt-12">
            <h2 className="text-heading">{screen.title}</h2>
            <div className="mt-4 [&_.reading>:last-child]:mb-0 md:[&_.reading]:text-card">
              {screen.body}
            </div>
            <p className="mt-6 mb-6">
              <Link href={`${readHref}#s-${screen.section}`} className="inline-flex min-h-11 items-center text-small font-semibold text-text-2 underline">
                Read more or ask the tutor
              </Link>
            </p>
            <div data-bar className={BAR}>
              {canGoBack && (
                <button type="button" onClick={previous} className={`${BUTTON} ${GHOST}`}>
                  Back
                </button>
              )}
              <button type="button" onClick={next} className={`${BUTTON} ${PRIMARY} ${ONWARD}`}>
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
