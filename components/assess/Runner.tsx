"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { answerQuestion, type AnswerResult, type Feedback } from "@/app/(app)/assess-actions";
import { BUTTON, GHOST, INPUT, PRIMARY } from "@/components/ui/styles";
import { SKIP } from "@/lib/assess/rule";
import type { Reason } from "@/lib/assess/engine";

export type RunnerQuestion = {
  slug: string;
  format: "text" | "choice" | "numeric";
  reason: Reason;
  prompt: React.ReactNode;
  options: { key: string; label: React.ReactNode }[];
  unit: string | null;
  answered: number;
};

// why this question, in the learner's words
const WHY: Record<Reason, string> = {
  recall: "From memory",
  apply: "Use it on a new problem",
  another: "The same idea, asked another way",
  confirm: "One more, to be sure",
  prerequisite: "An earlier idea this one builds on",
  connect: "Put the ideas together",
};
const REJECTED: Record<Extract<AnswerResult, { status: "rejected" }>["reason"], string> = {
  empty: "Answer first, or choose “I don't know yet”.",
  too_long: "Answers can be up to 4000 characters.",
  not_a_number: "Enter a number, like -3.5 or 1/2.",
  signed_out: "You're signed out. Sign in again to carry on from here.",
};

/** One question at a time. The server picks each question; this shows it, sends the answer and shows what came back. */
export function Runner({ assessmentId, title, exitHref, doneHref, question }: { assessmentId: string; title: string; exitHref: string; doneHref: string; question: RunnerQuestion }) {
  const router = useRouter();
  const id = useId();
  // a refresh can bring the next question while its feedback is still being read: keep showing the answered one
  const [shown, setShown] = useState(question);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [advance, setAdvance] = useState(false);
  const [busy, startTransition] = useTransition();
  const prompt = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);

  if (advance && question.slug !== shown.slug) {
    setShown(question);
    setAnswer("");
    setFeedback(null);
    setError(null);
    setAdvance(false);
  }
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else {
      window.scrollTo(0, 0);
      prompt.current?.focus({ preventScroll: true });
    }
  }, [shown.slug]);
  useEffect(() => {
    if (feedback) result.current?.focus();
  }, [feedback]);

  const send = (value: string) => {
    if (busy || feedback) return;
    if (!value.trim()) return setError(REJECTED.empty);
    setError(null);
    startTransition(async () => {
      try {
        const r = await answerQuestion(assessmentId, shown.slug, value);
        if (r.status === "ok") setFeedback(r.feedback);
        else if (r.status === "rejected") setError(REJECTED[r.reason]);
        else {
          setAdvance(true);
          router.refresh();
        }
      } catch {
        setError("Not sent. Check your connection and try again. Your answer is still here.");
      }
    });
  };
  const next = () => {
    if (feedback?.last) return router.push(doneHref);
    setAdvance(true);
    router.refresh();
  };

  const right = feedback?.score != null && feedback.score >= 0.7;
  const verdict = !feedback ? "" : feedback.score === null ? "Saved, grading later" : feedback.skipped ? "Here is how it works" : right ? "Correct" : feedback.score > 0 ? "Partly there" : "Not quite";
  const invalid = error ? { "aria-invalid": true, "aria-describedby": `${id}-err` } : {};

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[720px] flex-col px-4 md:px-6">
      <header className="flex items-center gap-4 border-b border-line py-4">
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
            <span key={i} className={`size-3.5 border-[1.5px] ${i < shown.answered || feedback ? "border-text bg-text" : "border-accent-edge bg-accent"}`} />
          ))}
        </div>
        <Link href={exitHref} aria-label="Leave. Your answers are saved." className="grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
          <XIcon size={20} aria-hidden="true" />
        </Link>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(answer);
        }}
        className="flex flex-1 flex-col py-8"
      >
        <div ref={prompt} id={`${id}-q`} tabIndex={-1} className="outline-none [&_.reading>:last-child]:mb-0">
          {shown.prompt}
        </div>

        {shown.format === "choice" ? (
          <fieldset aria-labelledby={`${id}-q`} aria-describedby={error ? `${id}-err` : undefined} className="mt-6 grid gap-2">
            {shown.options.map((o) => {
              const chosen = answer === o.key;
              const isRight = feedback?.correct === o.key;
              const mark = !feedback ? null : isRight ? "Correct answer" : chosen ? "Your answer" : null;
              return (
                <label
                  key={o.key}
                  className={`flex min-h-[52px] items-center gap-3 rounded-ui border-[1.5px] px-4 py-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${
                    chosen || isRight ? "border-text" : "border-field"
                  } ${chosen && !feedback ? "bg-surface-2" : ""} ${isRight ? "bg-surface-2" : ""} ${feedback ? "" : "cursor-pointer hover:bg-surface-2"}`}
                >
                  <input
                    type="radio"
                    name={`${id}-choice`}
                    value={o.key}
                    checked={chosen}
                    disabled={!!feedback}
                    onChange={() => {
                      setAnswer(o.key);
                      setError(null);
                    }}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className={`size-3.5 shrink-0 border-[1.5px] ${chosen ? "border-text bg-text" : "border-field"}`} />
                  <span className="min-w-0 flex-1 overflow-x-auto [&_.reading>:last-child]:mb-0 [&_.reading]:text-ui">{o.label}</span>
                  {mark && (
                    <span className="flex shrink-0 items-center gap-1 text-label font-semibold">
                      {isRight ? <CheckIcon size={16} aria-hidden="true" /> : <XIcon size={16} aria-hidden="true" />}
                      {mark}
                    </span>
                  )}
                </label>
              );
            })}
          </fieldset>
        ) : (
          <div className="mt-6 grid gap-2">
            <label htmlFor={`${id}-a`} className="text-small font-bold">
              Your answer
            </label>
            {shown.format === "numeric" ? (
              <div className="flex items-center gap-3">
                <input
                  id={`${id}-a`}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  readOnly={!!feedback}
                  // not inputMode="decimal": phone decimal pads have no minus sign or slash
                  autoComplete="off"
                  maxLength={40}
                  className={`${INPUT} max-w-48 tabular-nums`}
                  {...invalid}
                />
                {shown.unit && <span className="text-text-2">{shown.unit}</span>}
              </div>
            ) : (
              <textarea id={`${id}-a`} value={answer} onChange={(e) => setAnswer(e.target.value)} readOnly={!!feedback} maxLength={4000} rows={5} className={`${INPUT} min-h-28 resize-y`} {...invalid} />
            )}
          </div>
        )}

        {error && (
          <p id={`${id}-err`} role="alert" className="mt-3 flex items-start gap-2 text-small">
            <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
            {error}
          </p>
        )}

        {feedback && (
          <div ref={result} tabIndex={-1} role="group" aria-label={verdict} className="mt-8 border-t-2 border-text pt-4 outline-none">
            <h2 className="flex items-center gap-2 text-heading">
              {feedback.score === null ? <ClockIcon size={24} aria-hidden="true" /> : right ? <CheckIcon size={24} aria-hidden="true" /> : null}
              {verdict}
            </h2>
            {feedback.score === null && <p className="mt-2 text-small text-text-2">Your answer is safe. It will be graded the next time you study.</p>}
            {shown.format === "numeric" && !right && feedback.correct && (
              <p className="mt-2 font-semibold tabular-nums">
                The answer is {feedback.correct} {shown.unit}
              </p>
            )}
            {feedback.note && <div className="mt-3">{feedback.note}</div>}
            {feedback.criteria.length > 0 && (
              <ul className="mt-3 grid gap-2">
                {feedback.criteria.map((c) => (
                  <li key={c.criterion} className="text-small">
                    <span className="font-semibold">{c.criterion}: </span>
                    <span className="text-text-2">{c.score >= 0.7 ? "shown" : c.score > 0 ? "partly shown" : "missing"}. </span>
                    {c.comment}
                  </li>
                ))}
              </ul>
            )}
            {feedback.explanation && <div className="mt-3 rounded-ui bg-surface-2 p-4 [&_.reading>:last-child]:mb-0">{feedback.explanation}</div>}
          </div>
        )}

        {/* within thumb reach on phones; the buttons swap in place, so nothing jumps */}
        <div className="sticky bottom-0 mt-auto flex flex-wrap justify-end gap-3 bg-ground py-4 md:static md:mt-4">
          {feedback ? (
            <button type="button" onClick={next} aria-disabled={advance} className={`${BUTTON} ${PRIMARY} min-w-36`}>
              {feedback.last ? "See your result" : advance ? "Loading…" : "Next question"}
            </button>
          ) : (
            <>
              <button type="button" onClick={() => send(SKIP)} aria-disabled={busy} className={`${BUTTON} ${GHOST}`}>
                I don&apos;t know yet
              </button>
              <button type="submit" aria-disabled={busy || !answer.trim()} className={`${BUTTON} ${PRIMARY} min-w-36`}>
                {busy ? "Checking…" : "Check"}
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
