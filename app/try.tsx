"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";
import { gradeByRule, SKIP } from "@/lib/assess/rule";
import type { Solution } from "@/lib/content/task";

type Puzzle = { question: QuestionView; solution: Solution; explanation: React.ReactNode };

export function Try({ puzzles }: { puzzles: Puzzle[] }) {
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [answered, setAnswered] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const puzzle = puzzles[index];

  function show(next: number) {
    setAnswered(false);
    setAttempt((value) => value + 1);
    setIndex(next);
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.scrollIntoView({ block: "nearest" });
    });
  }

  return (
    <>
      <h2 ref={title} tabIndex={-1} className="mt-5 flex scroll-mt-8 items-center justify-between gap-3 text-small font-bold">
        {puzzle ? `Puzzle ${index + 1} of ${puzzles.length}` : "Demo complete"}
        <span aria-hidden="true" className="flex gap-1">
          {puzzles.map(({ question }, i) => (
            <span key={question.slug} className={`h-2 w-8 rounded-full ${i <= index ? "bg-text" : "bg-surface-2"}`} />
          ))}
        </span>
      </h2>
      {puzzle ? (
        <>
          <QuestionForm
            key={attempt}
            question={puzzle.question}
            submit={async (answer) => {
              const { solution, explanation } = puzzle;
              const score = gradeByRule("blanks", answer, { solution }, "")!.score;
              setAnswered(true);
              return {
                status: "ok",
                feedback: { score, skipped: answer === SKIP, correct: JSON.stringify(solution), explanation, note: null, criteria: [], last: false },
              };
            }}
            onNext={() => show(index + 1)}
            nextLabel={() => index === puzzles.length - 1 ? "Finish demo" : "Next puzzle"}
          />
          {answered && <button type="button" className="mb-3 min-h-11 self-start text-small font-semibold underline" onClick={() => show(index)}>Try again</button>}
        </>
      ) : (
        <div className="py-8">
          <h3 className="text-display-sm">One idea, three uses.</h3>
          <p className="my-5 text-read">You compared tastes, ratings and recommendations. Next time you see a big number, ask how large the group behind it was.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/sign-up" className={`${BUTTON} ${PRIMARY}`}>Create a free account</Link>
            <button type="button" className={`${BUTTON} ${GHOST}`} onClick={() => show(0)}>Play again</button>
          </div>
          <a href="#subjects" className="mt-4 inline-flex min-h-11 items-center font-semibold underline">Explore another subject</a>
        </div>
      )}
    </>
  );
}
