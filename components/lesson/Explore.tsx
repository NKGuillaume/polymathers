"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";

type Frame = { t: string; still: React.ReactNode; caption: React.ReactNode };

const LAYER = "[grid-area:1/1]";
const STEP = "grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-field transition-transform duration-(--duration) ease-out hover:bg-surface-2 active:translate-y-px aria-disabled:cursor-not-allowed aria-disabled:opacity-35";

const barsOf = (stage: HTMLElement | null, i: number) => [...(stage?.children[i]?.querySelectorAll<HTMLElement>("[data-bar]") ?? [])];

export function Explore({ control, start, frames }: { control: string; start: number; frames: Frame[] }) {
  const [at, setAt] = useState(start);
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const was = useRef(start);
  const last = frames.length - 1;
  const go = (to: number) => setAt(Math.max(0, Math.min(last, to)));

  useLayoutEffect(() => {
    if (was.current === at) return;
    const before = barsOf(stage.current, was.current).map((bar) => getComputedStyle(bar).transform);
    was.current = at;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    barsOf(stage.current, at).forEach((bar, i) => {
      for (const old of bar.getAnimations()) old.cancel();
      if (before[i]) bar.animate([{ transform: before[i] }, { transform: getComputedStyle(bar).transform }], { duration: 280, easing: "cubic-bezier(0.2, 0.9, 0.25, 1)" });
    });
  }, [at]);

  return (
    <div>
      <div
        role="group"
        aria-labelledby={id}
        onKeyDown={(e) => {
          if (e.target instanceof HTMLInputElement) return;
          const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
          if (!by) return;
          e.preventDefault();
          go(at + by);
        }}
      >
        <div className="flex items-center gap-3">
          <button type="button" aria-disabled={at === 0} onClick={() => go(at - 1)} className={STEP}>
            <MinusIcon size={20} aria-hidden="true" />
            <span className="sr-only">One step back</span>
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p id={id} className={frames[0].t.startsWith(control) ? "sr-only" : "text-small text-text-2"}>
              {control}
            </p>
            <p aria-hidden="true" className="grid text-heading">
              {frames.map((f, i) => (
                <span key={i} data-value={i === at ? "" : undefined} className={`${LAYER} ${i === at ? "" : "invisible"}`}>
                  {f.t}
                </span>
              ))}
            </p>
          </div>
          <button type="button" aria-disabled={at === last} onClick={() => go(at + 1)} className={STEP}>
            <PlusIcon size={20} aria-hidden="true" />
            <span className="sr-only">One step on</span>
          </button>
        </div>
        <input type="range" min={0} max={last} value={at} onChange={(e) => go(Number(e.target.value))} aria-labelledby={id} aria-valuetext={frames[at].t} className="dial w-full" />
      </div>
      <div ref={stage} className="mt-1 grid items-start">
        {frames.map((f, i) => (
          <div key={i} className={`${LAYER} min-w-0 ${i === at ? "" : "invisible"}`}>
            {f.still}
          </div>
        ))}
      </div>
      <div className="mt-4 grid text-ui">
        {frames.map((f, i) => (
          <p key={i} aria-hidden="true" className={`${LAYER} invisible`}>
            {f.caption}
          </p>
        ))}
        <p role="status" className={LAYER}>
          <span className="sr-only">{`${control}: ${frames[at].t}. `}</span>
          {frames[at].caption}
        </p>
      </div>
    </div>
  );
}
