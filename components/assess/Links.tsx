"use client";

import { useEffect, useId, useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { joins, LINKED, NOT_LINKED, pairsOf } from "@/lib/content/task";
import { lineBetween, type Dot, type Field } from "@/lib/link-lines";
import { Had, HINT, Mark, useDrag, type TaskProps } from "./pieces";

type Look = "drawn" | "right" | "missed" | "extra";
const LOOKS: Record<Look, { stroke: string; width: number; dashes?: string }> = {
  drawn: { stroke: "var(--accent-edge)", width: 3 },
  right: { stroke: "var(--good)", width: 3 },
  missed: { stroke: "var(--text)", width: 2, dashes: "7 5" },
  extra: { stroke: "var(--wrong)", width: 2, dashes: "2 5" },
};
const CROSS = 5;
const CARD = "relative flex size-full min-h-14 items-center rounded-ui border-[1.5px] bg-surface py-2 text-left text-ui font-semibold wrap-anywhere select-none";

export function Links({ view, solution, skipped, onAnswer }: TaskProps) {
  const keys = view.bank.map((piece) => piece.key);
  const pairs = pairsOf(keys);
  const [links, setLinks] = useState(() => pairs.map(() => NOT_LINKED));
  const [picked, setPicked] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const [dots, setDots] = useState<Dot[]>([]);
  const [grabbed, setGrabbed] = useState<Dot>({ x: 0, y: 0 });
  const [height, setHeight] = useState(1);
  const area = useRef<HTMLDivElement>(null);
  const id = useId();
  const label = (key: string) => view.bank.find((piece) => piece.key === key)!.label;
  const textOf = (key: string) => area.current?.querySelector(`[data-label="${key}"]`)?.textContent ?? "";

  useEffect(() => {
    const field = area.current!;
    const measure = () => {
      setHeight(field.offsetHeight);
      setDots([...field.querySelectorAll<HTMLElement>("[data-drop]")].map((card, i) => ({ x: card.offsetLeft + (i % 2 ? 0 : card.offsetWidth), y: card.offsetTop + card.offsetHeight / 2 })));
    };
    const watcher = new ResizeObserver(measure);
    watcher.observe(field);
    return () => watcher.disconnect();
  }, []);

  const toggle = (one: string, other: string) => {
    if (one === other) return;
    const at = pairs.findIndex(joins([one, other]));
    const next = links.map((link, i) => (i === at ? LINKED - link : link));
    setLinks(next);
    setPicked(null);
    setSaid(`${next[at] === LINKED ? "Line drawn" : "Line taken away"}: ${textOf(one)} to ${textOf(other)}.`);
    onAnswer(next.includes(LINKED) ? JSON.stringify(next) : "");
  };
  const { source, drag } = useDrag(toggle, !!solution);
  const tap = (key: string) => {
    if (picked && picked !== key) return toggle(picked, key);
    setPicked(picked ? null : key);
    setSaid(picked ? "" : `${textOf(key)} picked. Now choose what to link it to.`);
  };
  const grip = (key: string) => {
    const { onPointerDown, onClickCapture } = source(key);
    return {
      onClickCapture,
      onPointerDown: (e: React.PointerEvent) => {
        if (e.pointerType !== "mouse" && !(e.target as Element).closest("[data-dot]")) return;
        const box = area.current!.getBoundingClientRect();
        setGrabbed({ x: e.clientX - box.left, y: e.clientY - box.top });
        onPointerDown(e);
      },
    };
  };

  const field: Field = { left: dots[0]?.x ?? 0, right: dots[1]?.x ?? 0, height };
  const lookOf = (i: number): Look | null => {
    if (!solution) return links[i] === LINKED ? "drawn" : null;
    if (solution[i] === LINKED) return skipped || links[i] === LINKED ? "right" : "missed";
    return links[i] === LINKED ? "extra" : null;
  };
  const shown = pairs.flatMap((pair, i) => (lookOf(i) ? [{ pair, look: lookOf(i)! }] : []));
  const names = ([one, other]: [string, string]) => (
    <span className="min-w-0 wrap-anywhere">
      {label(one)} <span className="font-normal text-text-2">to</span> {label(other)}
    </span>
  );
  const linkedTo = (key: string) => pairs.flatMap((pair, i) => (links[i] === LINKED && pair.includes(key) ? [pair.find((other) => other !== key)!] : []));
  const extra = shown.filter((line) => line.look === "extra");
  const listed = solution ? shown.filter((line) => line.look !== "extra") : shown;

  return (
    <>
      {!solution && <p className={HINT}>Drag from one dot to another to draw a line. Or tap one, then tap the other. Do it again to take the line away.</p>}
      <div ref={area} className={`relative ${solution ? "mt-6" : "mt-4"}`}>
        <ul className="grid grid-cols-[minmax(0,1fr)_clamp(3.5rem,22%,10rem)_minmax(0,1fr)] gap-y-3">
          {view.bank.map(({ key }, i) => {
            const isLeft = i % 2 === 0;
            const words = (
              <span data-label={key} className={`min-w-0 flex-1 ${isLeft ? "pr-6 pl-3" : "pr-3 pl-6"}`}>
                {label(key)}
              </span>
            );
            const dot = (
              <span data-dot aria-hidden="true" className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center ${isLeft ? "-right-[22px]" : "-left-[22px]"} ${solution ? "" : "cursor-crosshair touch-none"}`}>
                <span className={`size-3.5 rounded-full border-[1.5px] ${picked === key || drag?.key === key ? "border-accent-edge bg-accent" : "border-field bg-surface"}`} />
              </span>
            );
            return (
              <li key={key} data-drop={key} className={isLeft ? "col-start-1" : "col-start-3"}>
                {solution ? (
                  <div className={`${CARD} border-field`}>
                    {words}
                    {dot}
                  </div>
                ) : (
                  <button type="button" data-item={key} aria-pressed={picked === key} onClick={() => tap(key)} {...grip(key)} className={`${CARD} ${picked === key ? "border-accent-edge bg-accent-soft" : "border-field hover:bg-surface-2"}`}>
                    {words}
                    {linkedTo(key).length > 0 && <span className="sr-only">, linked to {linkedTo(key).map((other, k) => <span key={other}>{k > 0 && ", "}{label(other)}</span>)}</span>}
                    {dot}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        {dots.length > 0 && (
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" strokeLinecap="round">
            {shown.map(({ pair, look }) => {
              const { path, middle } = lineBetween(dots[keys.indexOf(pair[0])], dots[keys.indexOf(pair[1])], field);
              const { stroke, width, dashes } = LOOKS[look];
              return (
                <g key={pair.join()} data-line={look} stroke={stroke} strokeWidth={width}>
                  <path d={path} strokeDasharray={dashes} />
                  {look === "extra" && <path d={`M ${middle.x - CROSS} ${middle.y - CROSS} l ${2 * CROSS} ${2 * CROSS} m 0 ${-2 * CROSS} l ${-2 * CROSS} ${2 * CROSS}`} strokeWidth={3} />}
                </g>
              );
            })}
            {drag && <path d={`M ${dots[keys.indexOf(drag.key)].x} ${dots[keys.indexOf(drag.key)].y} L ${grabbed.x + drag.x} ${grabbed.y + drag.y}`} stroke="var(--accent-edge)" strokeWidth={3} strokeDasharray="7 5" />}
          </svg>
        )}
      </div>
      {!solution && <p role="status" className="sr-only">{said}</p>}
      {listed.length > 0 && (
        <>
          <p id={`${id}-lines`} className="mt-5 text-small font-bold">
            {solution ? "The right lines" : "Your lines"}
          </p>
          <ul aria-labelledby={`${id}-lines`} className={`mt-2 ${solution ? "grid gap-1" : "flex flex-wrap gap-2"}`}>
            {listed.map(({ pair, look }) => (
              <li key={pair.join()} className={solution ? "flex min-h-11 flex-wrap items-center justify-between gap-x-3 rounded-ui bg-surface-2 px-3 py-2" : "max-w-full"}>
                {solution ? (
                  <>
                    {names(pair)}
                    {!skipped && (look === "right" ? <Mark right /> : <Had>You left it out</Had>)}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      toggle(...pair);
                      area.current?.querySelector<HTMLElement>(`[data-item="${pair[0]}"]`)?.focus();
                    }}
                    className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-ui bg-surface-2 px-3 py-2 text-left text-small font-semibold hover:bg-line"
                  >
                    <span className="sr-only">Take away: </span>
                    {names(pair)}
                    <XIcon size={16} aria-hidden="true" className="shrink-0 text-text-2" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {!skipped && extra.length > 0 && (
        <>
          <p id={`${id}-extra`} className="mt-4 text-small font-bold">
            You drew, but it does not belong
          </p>
          <ul aria-labelledby={`${id}-extra`} className="mt-2 grid gap-1">
            {extra.map(({ pair }) => (
              <li key={pair.join()} className="flex min-h-11 items-center justify-between gap-3 rounded-ui border-[1.5px] border-line px-3 py-2 text-text-2">
                <s>{names(pair)}</s>
                <Mark right={false} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
