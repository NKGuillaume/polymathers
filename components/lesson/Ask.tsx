"use client";

import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import type { Plane as PlaneData } from "@/lib/content/plane";
import { HELP_START, keepGuess, useVisit } from "@/lib/help";
import { CodeLine } from "./Code";
import { Plane } from "./Plane";

type View = { t: string; says?: React.ReactNode; plane?: PlaneData; code?: string[]; lit?: number[] };
type Option = { t: string; label: React.ReactNode; isRight: boolean; note?: React.ReactNode };
type Props = { guess?: string; after?: { guess: string; says: Record<string, React.ReactNode> }; alt: string; question: React.ReactNode; views: View[]; options: Option[]; then?: React.ReactNode };

const OPTION = "flex min-h-12 w-full items-center gap-3 rounded-ui border-[1.5px] px-4 py-2.5 text-left text-ui transition-colors duration-(--duration)";

function Shown({ view, alt }: { view: View; alt: string }) {
  const { help } = useVisit(usePathname());
  return (
    <>
      {view.plane && <Plane plane={view.plane} help={Math.max(HELP_START, help)} alt={alt} />}
      {view.code && (
        <ol className="grid gap-1 rounded-ui bg-surface-2 p-3">
          {view.code.map((line, i) => (
            <li key={i} className={`rounded-ui border-[1.5px] px-2 py-1 ${view.lit?.includes(i) ? "border-accent-edge bg-accent-soft" : "border-transparent"}`}>
              <CodeLine text={line} />
            </li>
          ))}
        </ol>
      )}
      {view.says && <p className="mt-3 text-ui">{view.says}</p>}
    </>
  );
}

export function Ask({ guess, after, alt, question, views, options, then }: Props) {
  const page = usePathname();
  const visit = useVisit(page);
  const id = useId();
  const [showing, setShowing] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const kept = guess ? visit.guesses[guess] : undefined;
  const earlier = after && Object.hasOwn(after.says, visit.guesses[after.guess] ?? "") ? after.says[visit.guesses[after.guess]] : null;
  const last = options.find((option) => option.t === picked.at(-1));
  const isSolved = options.some((option) => option.isRight && picked.includes(option.t));

  return (
    <div className={`figure w-full ${views.length ? "max-w-[528px]" : "max-w-[720px] md:px-0!"}`}>
      {earlier && <p className="mb-4 text-ui">{earlier}</p>}
      {views.length > 1 && (
        <div role="group" aria-label="Which one to show" className="mb-4 grid grid-cols-2 gap-1 rounded-ui bg-surface-2 p-1">
          {views.map((view, i) => (
            <button key={view.t} type="button" aria-pressed={i === showing} onClick={() => setShowing(i)} className={`min-h-11 rounded-ui border-[1.5px] px-3 text-small font-semibold ${i === showing ? "border-field bg-surface" : "border-transparent hover:border-field"}`}>
              {view.t}
            </button>
          ))}
        </div>
      )}
      {views.length > 0 && (
        <div className="grid items-start">
          {views.map((view, i) => (
            <div key={view.t} className={`min-w-0 [grid-area:1/1] ${i === showing ? "" : "invisible"}`}>
              <Shown view={view} alt={alt} />
            </div>
          ))}
        </div>
      )}
      <p id={id} className={`font-semibold ${views.length ? "mt-5 text-ui" : "text-card"}`}>
        {question}
      </p>
      <div role="group" aria-labelledby={id} className="mt-3 grid gap-2">
        {options.map((option) => {
          const isPicked = guess ? kept === option.t : picked.includes(option.t);
          const isShownRight = isPicked && option.isRight;
          return (
            <button
              key={option.t}
              type="button"
              aria-pressed={isPicked}
              onClick={() => (guess ? keepGuess(page, guess, option.t) : setPicked([...picked.filter((one) => one !== option.t), option.t]))}
              className={`${OPTION} ${isShownRight ? "border-good bg-good-soft" : isPicked && guess ? "border-accent-edge bg-accent-soft" : isPicked ? "border-field bg-surface-2 text-text-2" : "border-field bg-surface hover:bg-surface-2"}`}
            >
              <span className="min-w-0 flex-1">{option.label}</span>
              {isShownRight && <CheckIcon size={20} weight="bold" aria-hidden="true" className="shrink-0 text-good" />}
            </button>
          );
        })}
      </div>
      <div role="status" className="mt-4 text-ui empty:hidden">
        {guess && kept && <p className="text-text-2">Kept. The next screens show you.</p>}
        {last?.note && <p key={last.t} className={`animate-verdict rounded-ui p-4 ${last.isRight ? "bg-good-soft" : "bg-wrong-soft"}`}>
          <strong className="mb-1 block">{last.isRight ? "That’s right" : "Not quite. Try another answer."}</strong>
          {last.note}
        </p>}
        {isSolved && then && <p className="mt-3 animate-verdict border-t border-line pt-3 font-semibold">{then}</p>}
      </div>
    </div>
  );
}
