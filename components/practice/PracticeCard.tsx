"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { answerPractice } from "@/app/(app)/assess-actions";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { PASS } from "@/lib/assess/engine";
import type { CardReason } from "@/lib/practice-card";

const WHY: Record<CardReason, string> = {
  missed: "You missed this idea",
  lesson: "From this lesson",
  earlier: "From an earlier lesson",
};

export type CardRow = { question: QuestionView; idea: string; reason: CardReason };

export function PracticeCard({ rows: drawn }: { rows: CardRow[] }) {
  const [rows] = useState(drawn);
  const [open, setOpen] = useState<number | null>(null);
  const [started, setStarted] = useState<number[]>([]);
  const [results, setResults] = useState<Record<number, "right" | "missed">>({});
  const [closed, setClosed] = useState<number[]>([]);
  const list = useRef<HTMLOListElement>(null);
  const end = useRef<HTMLAnchorElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const row = open === null ? end.current : list.current?.querySelector<HTMLElement>(`[data-row="${open}"]`);
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: "nearest" });
  }, [open]);

  const show = (row: number | null) => {
    setOpen(row);
    if (row !== null) setStarted((rowsStarted) => (rowsStarted.includes(row) ? rowsStarted : [...rowsStarted, row]));
  };
  const next = (from: number) => {
    const done = [...closed, from];
    const left = rows.findIndex((_, i) => !done.includes(i));
    moved.current = true;
    setClosed(done);
    show(left === -1 ? null : left);
  };
  const answered = Object.keys(results).length;

  return (
    <section aria-labelledby="practice" className="mt-10 rounded-[20px] border-[1.5px] border-line bg-surface p-4 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="practice" className="text-heading">Practice</h2>
        <p className="text-small text-text-2 tabular-nums">{answered} of {rows.length} answered</p>
      </div>
      <p className="mt-1 text-text-2">{rows.length === 1 ? "One question" : `${rows.length} questions`} to help it stick.</p>
      <ol ref={list} className="mt-4 border-t border-line">
        {rows.map(({ question, idea, reason }, i) => {
          const isOpen = open === i;
          const label = (
            <>
              <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] text-small tabular-nums ${results[i] === "right" ? "border-good bg-good text-ground" : "border-field"}`}>
                {results[i] === "right" ? <CheckIcon size={16} weight="bold" /> : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold wrap-break-word">{idea}</span>
                <span className="block text-small text-text-2">{results[i] ? (results[i] === "right" ? "Correct" : "Will come back in practice") : WHY[reason]}</span>
              </span>
            </>
          );
          return (
            <li key={question.slug} className="border-b border-line">
              {closed.includes(i) ? (
                <div className="flex min-h-14 items-center gap-3 py-3">{label}</div>
              ) : (
                <button type="button" data-row={i} aria-expanded={isOpen} aria-controls={`practice-${i}`} onClick={() => show(isOpen ? null : i)} className="flex min-h-14 w-full items-center gap-3 rounded-ui py-3 text-left hover:bg-surface-2">
                  {label}
                  <CaretDownIcon size={20} aria-hidden="true" className={`shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                </button>
              )}
              <div id={`practice-${i}`} hidden={!isOpen} className="px-4 md:px-6 [&_[data-bar]]:bg-surface [&_form]:pt-2!">
                {started.includes(i) && !closed.includes(i) && (
                  <QuestionForm
                    question={question}
                    submit={async (answer, tries, record) => {
                      const result = await answerPractice(question.slug, answer, tries, record);
                      if (result.status === "ok") setResults((old) => ({ ...old, [i]: (result.feedback.score ?? 0) >= PASS ? "right" : "missed" }));
                      return result;
                    }}
                    onNext={() => next(i)}
                    nextLabel={() => (closed.length + 1 === rows.length ? "Done" : "Next")}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <Link ref={end} href="/practice" className={`${BUTTON} ${GHOST} mt-5 min-h-12`}>
        Keep practising
      </Link>
    </section>
  );
}
