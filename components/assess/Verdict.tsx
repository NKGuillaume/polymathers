"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import type { AnswerResult, Feedback } from "@/app/(app)/assess-actions";
import { PASS } from "@/lib/assess/engine";
import { signInPath } from "@/lib/auth/sign-in-path";

export const REJECTED: Record<Extract<AnswerResult, { status: "rejected" }>["reason"], string> = {
  empty: "Answer first, or choose “I don't know yet”.",
  too_long: "Answers can be up to 4000 characters.",
  not_a_number: "Enter a number, like -3.5 or 1/2.",
  signed_out: "You're signed out, so this answer wasn't sent.",
};

export const LESSON_CHANGED = "This lesson has changed since you opened it. Reload the page to go on.";
export const NOT_SENT = "Not sent. Check your connection and try again. Your answer is still here.";

export function Problem({ id, reason, page }: { id: string; reason: string; page: string }) {
  const message = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    message.current?.scrollIntoView({ block: "nearest" });
  }, [reason]);
  return (
    <p ref={message} id={id} role="alert" className="mt-3 flex scroll-mb-[92px] items-start gap-2 text-small">
      <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
      <span>
        {reason}
        {reason === REJECTED.signed_out && (
          <>
            {" "}
            <Link href={signInPath(page)} className="font-semibold underline">
              Sign in to carry on
            </Link>
          </>
        )}
      </span>
    </p>
  );
}

export function Verdict({ feedback, format, unit, onNext }: { feedback: Feedback; format: string; unit: string | null; onNext: () => void }) {
  const result = useRef<HTMLDivElement>(null);
  const topOfVerdict = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    result.current?.focus({ preventScroll: true });
    topOfVerdict.current?.scrollIntoView({ block: "nearest" });
  }, []);
  const right = feedback.score != null && feedback.score >= PASS;
  const partly = !right && !!feedback.score;
  const withBank = partly && feedback.wrong?.length === 0;
  const verdict = feedback.score === null ? "Saved, grading later" : feedback.skipped ? "Here is how it works" : right ? "Correct" : withBank ? "Every gap is right" : partly ? "Partly there" : "Not quite";

  return (
    <div
      ref={result}
      tabIndex={-1}
      role="group"
      aria-label={verdict}
      data-verdict
      onKeyDown={(e) => {
        if (e.key !== "Enter" || e.repeat || e.target !== e.currentTarget) return;
        e.preventDefault();
        onNext();
      }}
      className={`relative mt-6 mb-6 animate-verdict rounded-ui p-4 outline-none md:p-6 ${feedback.score === null || feedback.skipped ? "bg-surface" : right ? "bg-good-soft" : "bg-wrong-soft"}`}
    >
      <span ref={topOfVerdict} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full max-h-[38dvh] scroll-mb-[92px]" />
      <h2 className="flex items-center gap-3 text-heading">
        {!feedback.skipped && (
          <span aria-hidden="true" className={`grid size-9 shrink-0 animate-cell place-items-center rounded-full border-[1.5px] ${right ? "border-good bg-good text-good-soft" : partly ? "border-wrong bg-linear-to-t from-wrong from-50% to-transparent to-50%" : feedback.score === null ? "border-text" : "border-wrong text-wrong"}`}>
            {feedback.score === null ? <ClockIcon size={24} /> : right ? <CheckIcon size={24} weight="bold" /> : partly ? null : <XIcon size={24} />}
          </span>
        )}
        {verdict}
      </h2>
      {feedback.score === null && <p className="mt-2 text-small text-text-2">Your answer is safe. It will be graded the next time you study.</p>}
      {format === "numeric" && !right && feedback.correct && (
        <p className="mt-2 font-semibold tabular-nums">
          The answer is {feedback.correct} {unit}
        </p>
      )}
      {feedback.note && <div className="mt-3">{feedback.note}</div>}
      {feedback.criteria.length > 0 && (
        <ul className="mt-3 grid gap-2">
          {feedback.criteria.map((c) => (
            <li key={c.criterion} className="text-small">
              <span className="font-semibold">{c.criterion}: </span>
              <span className="text-text-2">{c.score >= PASS ? "shown" : c.score > 0 ? "partly shown" : "missing"}. </span>
              {c.comment}
            </li>
          ))}
        </ul>
      )}
      {feedback.explanation && <div className="mt-4 border-t border-text/20 pt-4 [&_.reading>:last-child]:mb-0">{feedback.explanation}</div>}
    </div>
  );
}
