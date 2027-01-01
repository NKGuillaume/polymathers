"use client";

import { usePathname } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import type { AnswerResult, Feedback } from "@/app/(app)/assess-actions";
import { BAR, BUTTON, GHOST, INPUT, ONWARD, PRIMARY } from "@/components/ui/styles";
import type { AnswerRecord } from "@/lib/assess/answer-record";
import { SKIP } from "@/lib/assess/rule";
import { Stepped, type SteppedView } from "./Stepped";
import type { Retry, TaskView } from "./pieces";
import { Task } from "./Task";
import { useAnswerRecord } from "./useAnswerRecord";
import { LESSON_CHANGED, NOT_SENT, Problem, REJECTED, Verdict } from "./Verdict";

export type QuestionView = {
  slug: string;
  format: "text" | "choice" | "numeric" | "task" | "steps";
  prompt: React.ReactNode;
  options: { key: string; label: React.ReactNode }[];
  unit: string | null;
  task: TaskView | null;
  stepped: SteppedView | null;
};

type Props = {
  question: QuestionView;
  intro?: string;
  submit: (answer: string, tries: number, record: AnswerRecord) => Promise<AnswerResult>;
  onNext: () => void;
  onRetry?: () => void;
  nextLabel: (f: Feedback) => string;
  onMoved?: () => void;
  asksConfidence?: boolean;
};

export const QuestionForm = (props: Props) => (props.question.stepped ? <Stepped {...props} view={props.question.stepped} /> : <OneAnswer {...props} />);

function OneAnswer({ question: shown, intro, submit, onNext, onRetry, nextLabel, onMoved }: Props) {
  const id = useId();
  const page = usePathname();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState<Retry | null>(null);
  const [tries, setTries] = useState(0);
  const [busy, startTransition] = useTransition();
  const { form, recordFor, notSaved } = useAnswerRecord();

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
        } else if (r.status === "rejected") setError(REJECTED[r.reason]);
        else if (onMoved) onMoved();
        else setError(LESSON_CHANGED);
      } catch {
        setError(NOT_SENT);
      }
    });
  };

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

      {error && <Problem id={`${id}-err`} reason={error} page={page} />}

      {feedback && <Verdict feedback={feedback} format={shown.format} unit={shown.unit} onNext={onNext} />}

      <div aria-hidden="true" className="min-h-6 flex-1" />
      <div data-bar className={`${BAR} flex-wrap`}>
        {feedback && onRetry && (
          <button type="button" onClick={onRetry} className={`${BUTTON} ${GHOST} min-h-12 max-sm:px-2`}>Try again</button>
        )}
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
