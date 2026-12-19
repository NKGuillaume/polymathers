"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { gradePending, submitAnswer, type SubmitResult } from "@/app/(app)/lesson/[slug]/actions";
import { BUTTON, GHOST, INPUT, PRIMARY } from "@/components/ui/styles";
import type { GradeView } from "@/lib/ai/provider";

const MAX = 4000;
const pct = (n: number) => `${Math.round(Math.min(1, Math.max(0, n)) * 100)}%`;

type Phase = { k: "idle" | "submitting" | "not_sent" } | SubmitResult;

/** An exercise with an answer box (Issue 4 states). The draft lives in localStorage until the answer is saved. */
export function ExerciseBox({
  slug,
  kind,
  prompt,
  pathwayHref,
  initial,
  initialAnswer,
}: {
  slug: string;
  kind: string;
  prompt: React.ReactNode;
  pathwayHref: string;
  initial: SubmitResult | null;
  /** the latest saved answer, shown until the learner edits it */
  initialAnswer: string;
}) {
  const id = useId();
  const key = `draft:${slug}`;
  const [text, setText] = useState(initialAnswer);
  const [saved, setSaved] = useState(initialAnswer);
  const [phase, setPhase] = useState<Phase>(initial ?? { k: "idle" });

  // restored after mount: the server has no localStorage
  useEffect(() => {
    try {
      const d = localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from an external store
      if (d) setText(d);
    } catch {
      /* storage blocked: no draft */
    }
  }, [key]);

  const change = (v: string) => {
    setText(v);
    try {
      if (v) localStorage.setItem(key, v);
      else localStorage.removeItem(key);
    } catch {
      /* storage full or blocked: the answer still sits in the box */
    }
  };

  const busy = "k" in phase && phase.k === "submitting";
  const empty = !text.trim();

  async function run(call: () => Promise<SubmitResult>) {
    setPhase({ k: "submitting" });
    const sent = text;
    try {
      const r = await call();
      if (r.status !== "rejected") {
        // saved on the server (graded or pending): the draft has done its job
        setSaved(sent.trim());
        try {
          localStorage.removeItem(key);
        } catch {}
      }
      setPhase(r);
    } catch {
      setPhase({ k: "not_sent" }); // the answer stays in the box and in the draft
    }
  }

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (empty || busy) return; // aria-disabled, not disabled: the button keeps keyboard focus
    void run(() => submitAnswer(slug, text));
  };

  const rejected: Record<string, React.ReactNode> = {
    empty: "Write an answer first",
    too_long: `Answers can be up to ${MAX} characters`,
    not_enrolled: (
      <>
        Enrol in this pathway to submit answers.{" "}
        <Link href={pathwayHref} className="font-semibold underline">
          Go to the pathway
        </Link>
      </>
    ),
    not_found: "This exercise isn't available any more",
    signed_out: (
      <>
        You&apos;re signed out. Your answer is kept on this device.{" "}
        <Link href="/sign-in" className="font-semibold underline">
          Sign in again
        </Link>
      </>
    ),
  };

  return (
    <section aria-labelledby={`${id}-q`} className="mt-6 rounded-ui border-2 border-text p-4 md:p-6">
      <p className="text-label font-semibold text-text-2">{kind === "end_check" ? "End check" : kind === "check" ? "Check" : "Exercise"}</p>
      <div id={`${id}-q`} className="mt-1 [&_.reading>:last-child]:mb-0">
        {prompt}
      </div>

      <form onSubmit={submit} className="mt-4 grid gap-2">
        <label htmlFor={`${id}-a`} className="text-small font-bold">
          Your answer
        </label>
        <textarea
          id={`${id}-a`}
          value={text}
          onChange={(e) => change(e.target.value)}
          maxLength={MAX}
          rows={4}
          aria-describedby={`${id}-n`}
          className={`${INPUT} min-h-28 resize-y`}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p id={`${id}-n`} className="text-small text-text-2 tabular-nums">
            {empty ? "Write an answer first" : `${text.length} / ${MAX}`}
          </p>
          <button type="submit" aria-disabled={empty || busy} aria-describedby={`${id}-n`} className={`${BUTTON} ${PRIMARY}`}>
            {busy ? "Submitting…" : "Submit"}
          </button>
        </div>
      </form>

      {"k" in phase && phase.k === "not_sent" && (
        <div role="alert" className="mt-4 flex flex-wrap items-center gap-3 text-small">
          <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
          <p>
            Not sent <span aria-hidden="true">·</span>
          </p>
          <button type="button" onClick={() => submit()} className={`${BUTTON} ${GHOST}`}>
            Retry
          </button>
        </div>
      )}
      {"status" in phase && phase.status === "rejected" && (
        <p role="alert" className="mt-4 flex items-start gap-2 text-small">
          <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
          <span>{rejected[phase.reason]}</span>
        </p>
      )}

      {/* always mounted, so a grade arriving is announced once; a grade already there on load is not */}
      <div role="status" aria-live="polite" className="empty:hidden">
        {"status" in phase && phase.status === "pending" && phase.reason === "not_allowed" && (
          <p className="mt-4 flex items-center gap-3 text-small">
            <CheckIcon size={20} aria-hidden="true" className="shrink-0" />
            <span>
              Saved <span aria-hidden="true">·</span> AI grading isn&apos;t available for this book
            </span>
          </p>
        )}
        {"status" in phase && phase.status === "pending" && phase.reason !== "not_allowed" && (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-small">
            <ClockIcon size={20} aria-hidden="true" className="shrink-0" />
            <p>
              Saved <span aria-hidden="true">·</span> grading delayed <span aria-hidden="true">·</span>
            </p>
            <button
              type="button"
              aria-disabled={busy}
              // an edited answer is a new attempt: Retry grades what is on screen
              onClick={() => !busy && void run(() => (text.trim() === saved ? gradePending(phase.attemptId) : submitAnswer(slug, text)))}
              className={`${BUTTON} ${GHOST}`}
            >
              Retry
            </button>
          </div>
        )}
        {"status" in phase && phase.status === "graded" && <Graded score={phase.score} grade={phase.grade} />}
      </div>
    </section>
  );
}

function Graded({ score, grade }: { score: number; grade: GradeView }) {
  return (
    <div className="mt-6 border-t border-line pt-4">
      <p className="flex items-center gap-2 font-extrabold">
        <CheckIcon size={20} aria-hidden="true" />
        Graded <span className="tabular-nums">{pct(score)}</span>
      </p>
      <ul className="mt-3 grid gap-3">
        {grade.criteria.map((c) => (
          <li key={c.criterion} className="text-small">
            <p className="flex justify-between gap-3 font-semibold">
              <span>{c.criterion}</span>
              <span className="tabular-nums">{pct(c.score)}</span>
            </p>
            {c.comment && <p className="text-text-2">{c.comment}</p>}
          </li>
        ))}
      </ul>
      {grade.feedback && <p className="mt-4">{grade.feedback}</p>}
      {grade.strengths.length > 0 && <List title="Strengths" items={grade.strengths} />}
      {grade.misconceptions.length > 0 && <List title="To revisit" items={grade.misconceptions} />}
    </div>
  );
}

const List = ({ title, items }: { title: string; items: string[] }) => (
  <>
    <p className="mt-4 text-small font-bold">{title}</p>
    <ul className="mt-1 list-disc pl-6 text-small">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  </>
);
