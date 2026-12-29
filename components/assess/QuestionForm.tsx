"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import type { AnswerResult, Feedback } from "@/app/(app)/assess-actions";
import { BAR, BUTTON, GHOST, INPUT, ONWARD, PRIMARY } from "@/components/ui/styles";
import type { AnswerRecord } from "@/lib/assess/answer-record";
import { SKIP } from "@/lib/assess/rule";
import { signInPath } from "@/lib/auth/sign-in-path";
import { Task, type Retry, type TaskView } from "./Task";
import { useAnswerRecord } from "./useAnswerRecord";

export type QuestionView = {
  slug: string;
  format: "text" | "choice" | "numeric" | "task";
  prompt: React.ReactNode;
  options: { key: string; label: React.ReactNode }[];
  unit: string | null;
  task: TaskView | null;
};

const REJECTED: Record<Extract<AnswerResult, { status: "rejected" }>["reason"], string> = {
  empty: "Answer first, or choose “I don't know yet”.",
  too_long: "Answers can be up to 4000 characters.",
  not_a_number: "Enter a number, like -3.5 or 1/2.",
  signed_out: "You're signed out, so this answer wasn't sent.",
};

export function QuestionForm({
  question: shown,
  intro,
  submit,
  onNext,
  nextLabel,
  onMoved,
}: {
  question: QuestionView;
  intro?: string;
  submit: (answer: string, tries: number, record: AnswerRecord) => Promise<AnswerResult>;
  onNext: () => void;
  nextLabel: (f: Feedback) => string;
  onMoved?: () => void;
}) {
  const id = useId();
  const page = usePathname();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState<Retry | null>(null);
  const [tries, setTries] = useState(0);
  const [busy, startTransition] = useTransition();
  const { form, recordFor, notSaved } = useAnswerRecord();
  const result = useRef<HTMLDivElement>(null);
  const topOfVerdict = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!feedback) return;
    result.current?.focus({ preventScroll: true });
    topOfVerdict.current?.scrollIntoView({ block: "nearest" });
  }, [feedback]);

  const send = (value: string) => {
    if (busy || feedback) return;
    if (!value.trim()) return setError(REJECTED.empty);
    setError(null);
    startTransition(async () => {
      try {
        const r = await submit(value, tries, recordFor(value));
        if (r.status === "ok") setFeedback(r.feedback);
        else if (r.status === "retry") {
          notSaved();
          setRetry({ wrong: r.wrong, note: r.note, bank: r.bank, sent: value });
          setTries(tries + 1);
        }
        else if (r.status === "rejected") {
          notSaved();
          setError(REJECTED[r.reason]);
        }
        else if (onMoved) onMoved();
        else setError("This lesson has changed since you opened it. Reload the page to go on.");
      } catch {
        setError("Not sent. Check your connection and try again. Your answer is still here.");
      }
    });
  };

  const right = feedback?.score != null && feedback.score >= 0.7;
  const partly = !right && !!feedback?.score;
  const withBank = partly && feedback?.wrong?.length === 0;
  const verdict = !feedback ? "" : feedback.score === null ? "Saved, grading later" : feedback.skipped ? "Here is how it works" : right ? "Correct" : withBank ? "Every gap is right" : partly ? "Partly there" : "Not quite";
  const invalid = error ? { "aria-invalid": true, "aria-describedby": `${id}-err` } : {};

  return (
    <form
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        send(answer);
      }}
      className="flex flex-1 flex-col pt-6 md:pt-12 [&>:not([data-bar])]:max-w-[760px]"
    >
      {intro && <p className="mb-3 text-text-2">{intro}</p>}
      <div id={`${id}-q`} className="font-semibold md:text-card [&_.reading>:last-child]:mb-0">
        {shown.prompt}
      </div>

      {shown.task ? (
        <Task
          view={shown.task}
          labelledBy={`${id}-q`}
          solution={feedback?.correct ? (JSON.parse(feedback.correct) as (string | number)[]) : null}
          skipped={!!feedback?.skipped}
          wrong={feedback?.wrong}
          retry={retry}
          onAnswer={(a) => {
            setAnswer(a);
            setError(null);
          }}
        />
      ) : shown.format === "choice" ? (
        <fieldset aria-labelledby={`${id}-q`} aria-describedby={error ? `${id}-err` : undefined} className="mt-6 grid min-w-0 grid-cols-1 gap-2">
          {shown.options.map((o) => {
            const chosen = answer === o.key;
            const isRight = feedback?.correct === o.key;
            const mark = !feedback ? null : isRight ? "Correct answer" : chosen ? "Your answer" : null;
            return (
              <label
                key={o.key}
                className={`flex min-h-14 items-center gap-3 rounded-ui border-[1.5px] px-4 py-3 transition-colors duration-(--duration) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${
                  isRight ? "border-good bg-good-soft" : !chosen ? "border-field bg-surface" : feedback ? "border-wrong bg-wrong-soft" : "border-accent-edge bg-accent-soft"
                } ${feedback ? "" : `cursor-pointer ${chosen ? "" : "hover:bg-surface-2"}`}`}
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
                <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] after:size-2.5 after:rounded-full ${chosen ? "border-text after:bg-text" : "border-field"}`} />
                <span className="min-w-0 flex-1 overflow-x-auto wrap-anywhere [&_.reading>:last-child]:mb-0 [&_.reading]:text-ui">{o.label}</span>
                {mark && (
                  <span className={`flex shrink-0 items-center gap-1 text-label font-semibold ${isRight ? "text-good" : "text-wrong"}`}>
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
          <span>
            {error}
            {error === REJECTED.signed_out && (
              <>
                {" "}
                <Link href={signInPath(page)} className="font-semibold underline">
                  Sign in to carry on
                </Link>
              </>
            )}
          </span>
        </p>
      )}

      {feedback && (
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
          {feedback.explanation && <div className="mt-4 border-t border-text/20 pt-4 [&_.reading>:last-child]:mb-0">{feedback.explanation}</div>}
        </div>
      )}

      <div aria-hidden="true" className="min-h-6 flex-1" />
      <div data-bar className={`${BAR} flex-wrap`}>
        {feedback ? (
          <button type="button" onClick={onNext} className={`${BUTTON} ${PRIMARY} ${ONWARD}`}>
            {nextLabel(feedback)}
          </button>
        ) : (
          <>
            <button type="button" onClick={() => send(SKIP)} aria-disabled={busy} className={`${BUTTON} ${GHOST} min-h-12 whitespace-nowrap max-sm:px-3`}>
              I don&apos;t know yet
            </button>
            <button type="submit" aria-disabled={busy || !answer.trim()} className={`${BUTTON} ${PRIMARY} ${ONWARD}`}>
              {busy ? "Checking…" : "Check"}
            </button>
          </>
        )}
      </div>
    </form>
  );
}
