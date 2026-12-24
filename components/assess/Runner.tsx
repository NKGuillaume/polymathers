"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { answerQuestion } from "@/app/(app)/assess-actions";
import type { Reason } from "@/lib/assess/engine";
import { QuestionForm, type QuestionView } from "./QuestionForm";

export type RunnerQuestion = QuestionView & { reason: Reason; answered: number };

const WHY: Record<Reason, string> = {
  recall: "From memory",
  apply: "Use it on a new problem",
  another: "The same idea, asked another way",
  confirm: "One more, to be sure",
  prerequisite: "An earlier idea this one builds on",
  connect: "Put the ideas together",
};

export function Runner({ assessmentId, title, exitHref, doneHref, question }: { assessmentId: string; title: string; exitHref: string; doneHref: string; question: RunnerQuestion }) {
  const router = useRouter();
  const [shown, setShown] = useState(question);
  const [answered, setAnswered] = useState(false);
  const [upcoming, setUpcoming] = useState<RunnerQuestion | null>(null);
  const [stale, setStale] = useState<RunnerQuestion | null>(null);
  const body = useRef<HTMLDivElement>(null);

  // The next question arrives with the result. Only when the server says this one has moved on do we
  // reload the page, and wait until its question is a new object, not the one from the first load.
  const show = (q: RunnerQuestion) => {
    setShown(q);
    setAnswered(false);
    setUpcoming(null);
    setStale(null);
  };
  if (stale && question !== stale) show(question);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else {
      window.scrollTo(0, 0);
      body.current?.focus({ preventScroll: true });
    }
  }, [shown.slug]);
  // The browser keeps this page as it first loaded. After an instant Next that copy is behind,
  // so refresh on the way out, or Back would show a question that is already answered.
  const behind = useRef(false);
  useEffect(() => () => {
    if (behind.current) router.refresh();
  }, [router]);
  const swapped = useRef(-Infinity);
  const next = () => {
    behind.current = !!upcoming;
    if (!upcoming) return router.push(doneHref);
    swapped.current = performance.now();
    show(upcoming);
  };
  // On a phone "I don't know yet" lands where "Next question" was, so the second tap of a double tap must not count.
  const ignoreDoubleTap = (e: React.MouseEvent) => {
    if (!answered && performance.now() - swapped.current < 400 && (e.target as Element).closest("[data-bar] button[type=button]")) e.stopPropagation();
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-4 md:min-h-[min(100dvh,760px)] md:px-6">
      <header className="sticky top-0 z-5 -mx-4 flex items-center gap-4 border-b border-line bg-ground px-4 py-2 md:-mx-6 md:px-6 md:py-3">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-title">{title}</h1>
          <p className="text-small text-text-2">
            Question <span className="tabular-nums">{shown.answered + 1}</span>
            <span aria-hidden="true"> · </span>
            <span className="sr-only">. </span>
            {WHY[shown.reason]}
          </p>
        </div>
        <div aria-hidden="true" className="hidden gap-1 sm:flex">
          {Array.from({ length: shown.answered + 1 }, (_, i) => (
            <span key={i} className={`size-3 rounded-full border-[1.5px] ${i < shown.answered || answered ? "border-text bg-text" : "border-accent-edge bg-accent"}`} />
          ))}
        </div>
        <Link href={exitHref} aria-label="Leave. Your answers are saved." className="grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
          <XIcon size={20} aria-hidden="true" />
        </Link>
      </header>

      <div ref={body} tabIndex={-1} onClickCapture={ignoreDoubleTap} className="flex flex-1 flex-col outline-none">
        <QuestionForm
          key={shown.slug}
          question={shown}
          submit={async (answer, tries) => {
            const r = await answerQuestion(assessmentId, shown.slug, answer, tries);
            if (r.status === "ok") {
              setAnswered(true);
              setUpcoming(r.next ?? null);
            }
            return r;
          }}
          onMoved={() => {
            setStale(question);
            router.refresh();
          }}
          onNext={next}
          nextLabel={(f) => (f.last ? "See your result" : "Next question")}
        />
      </div>
    </div>
  );
}
