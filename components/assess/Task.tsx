"use client";

import { Fragment, useRef, useState } from "react";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowUp";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { DotsSixVerticalIcon } from "@phosphor-icons/react/dist/ssr/DotsSixVertical";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import type { Solution, TaskFormat } from "@/lib/content/task";

type Tok = { key: string; label: React.ReactNode };
export type TaskView = { format: TaskFormat; code: boolean; parts?: { glued: string; body: React.ReactNode }[]; lines?: React.ReactNode[]; bins?: React.ReactNode[]; bank: Tok[] };
type Slot = string | number | null;
type Props = { view: TaskView; labelledBy: string; solution: Solution | null; skipped: boolean; onAnswer: (answer: string) => void };

const TOKEN = "inline-flex min-h-11 max-w-full wrap-anywhere items-center rounded-ui border-[1.5px] px-3 py-2 text-left text-ui font-semibold";
const LOOSE = `${TOKEN} touch-none cursor-grab border-field bg-surface select-none hover:bg-surface-2 active:cursor-grabbing`;
const CODE = "font-[ui-monospace,Consolas,monospace] whitespace-pre-wrap wrap-anywhere";
// where the learner had put a piece that belongs elsewhere
const Had = ({ children }: { children: React.ReactNode }) => (
  <span className="flex shrink-0 items-center gap-2 text-label font-normal text-text-2">
    <span>You: {children}</span>
    <Mark right={false} />
  </span>
);
const HINT = "mt-6 text-small text-text-2";

/**
 * Pointer dragging for mouse, touch and pen. A press that doesn't move stays a click, and every task can be done with
 * clicks alone, so the keyboard and screen readers are covered too.
 */
function useDrag(onDrop: (key: string, target: string) => void, locked: boolean) {
  const [drag, setDrag] = useState<{ key: string; x: number; y: number } | null>(null);
  const moved = useRef(false);
  const source = (key: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (locked || e.button !== 0) return;
      const from = { x: e.clientX, y: e.clientY };
      moved.current = false;
      const move = (m: PointerEvent) => {
        const x = m.clientX - from.x;
        const y = m.clientY - from.y;
        if (!moved.current && Math.hypot(x, y) < 6) return;
        moved.current = true;
        setDrag({ key, x, y });
      };
      const end = (u: PointerEvent) => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        setDrag(null);
        if (u.type === "pointercancel" || !moved.current) return;
        const target = document
          .elementsFromPoint(u.clientX, u.clientY)
          .map((el) => el.closest<HTMLElement>("[data-drop]"))
          .find(Boolean);
        if (target) onDrop(key, target.dataset.drop!);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
    },
    // the click that ends a drag is not a tap
    onClickCapture: (e: React.MouseEvent) => {
      if (!moved.current) return;
      moved.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
    style: drag?.key === key ? ({ transform: `translate(${drag.x}px, ${drag.y}px)`, position: "relative", zIndex: 10, pointerEvents: "none" } as const) : undefined,
  });
  return { source, dragging: drag !== null };
}

const Mark = ({ right }: { right: boolean }) => (right ? <CheckIcon size={16} aria-label="Right" className="shrink-0" /> : <XIcon size={16} aria-label="Not right" className="shrink-0" />);

export function Task(p: Props) {
  const Body = { blanks: Blanks, fix: Fix, order: Order, sort: Sort }[p.view.format];
  return (
    <div role="group" aria-labelledby={p.labelledBy}>
      <Body {...p} />
    </div>
  );
}

/** The slots a learner fills. The answer goes up only when every slot is filled. */
function useSlots(size: number, onAnswer: Props["onAnswer"]) {
  const [slots, setSlots] = useState<Slot[]>(() => Array(size).fill(null));
  const put = (next: Slot[]) => {
    setSlots(next);
    onAnswer(next.includes(null) ? "" : JSON.stringify(next));
  };
  return [slots, put] as const;
}

function Blanks({ view, solution, skipped, onAnswer }: Props) {
  const parts = view.parts!;
  const [slots, put] = useSlots(parts.length - 1, onAnswer);
  const place = (key: string, at: number) => put(slots.map((s, i) => (i === at ? key : s === key ? null : s)));
  const { source, dragging } = useDrag((key, target) => place(key, Number(target)), !!solution);
  const label = (key: Slot) => view.bank.find((t) => t.key === key)?.label;
  return (
    <>
      {!solution && <p className={HINT}>Drag each piece into its gap, or tap to place it.</p>}
      <div className={`mt-3 rounded-ui bg-surface-2 p-4 text-ui leading-[3.25] md:p-6 ${view.code ? CODE : "text-read"}`}>
        {parts.map((part, i) => {
          const has = slots[i];
          const right = solution ? has === solution[i] : null;
          return (
            <Fragment key={i}>
              {part.body}
              {i < parts.length - 1 && (
                <>
                  <span className="whitespace-nowrap">
                    {solution ? (
                      <span className="mx-1 inline-flex max-w-[calc(100%-1rem)] flex-wrap items-center gap-x-2 whitespace-pre-wrap rounded-ui border-[1.5px] border-text bg-surface px-3 py-2 align-middle leading-normal font-semibold">
                        {has !== null && !right && (
                          <>
                            <Mark right={false} />
                            <s className="font-normal text-text-2">{label(has)}</s>
                          </>
                        )}
                        {label(solution[i])}
                        {!skipped && right && <Mark right />}
                      </span>
                    ) : (
                      <button
                        type="button"
                        data-drop={i}
                        onClick={() => has !== null && put(slots.map((s, j) => (j === i ? null : s)))}
                        className={`mx-1 inline-flex min-h-11 max-w-[calc(100%-1rem)] min-w-20 whitespace-pre-wrap items-center justify-center rounded-ui border-[1.5px] px-3 py-1 align-middle leading-normal font-semibold ${
                          has !== null ? "border-text bg-surface" : `border-dashed border-field ${dragging ? "bg-surface" : ""}`
                        }`}
                      >
                        <span className="sr-only">Gap {i + 1}: </span>
                        {has !== null ? label(has) : <span className="sr-only">empty</span>}
                      </button>
                    )}
                    {parts[i + 1].glued}
                  </span>
                  {parts[i + 1].glued && " "}
                </>
              )}
            </Fragment>
          );
        })}
      </div>
      {!solution && (
        <div className="mt-4 flex flex-wrap gap-2">
          {view.bank.map((t) => {
            const used = slots.includes(t.key);
            return (
              <button
                key={t.key}
                type="button"
                {...source(t.key)}
                aria-disabled={used}
                onClick={() => {
                  const free = slots.indexOf(null);
                  if (!used && free >= 0) place(t.key, free);
                }}
                className={`${LOOSE} ${view.code ? CODE : ""} ${used ? "opacity-35" : ""}`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

function Fix({ view, solution, skipped, onAnswer }: Props) {
  const [[line, fix], put] = useSlots(2, onAnswer);
  const { source, dragging } = useDrag((key, target) => put([Number(target), key]), !!solution);
  const label = (key: Slot) => view.bank.find((t) => t.key === key)?.label;
  const shownFix = solution ? solution[1] : fix;
  return (
    <>
      {!solution && <p className={HINT}>Tap the line that is wrong. Then drag the right fix onto it, or tap the fix.</p>}
      <ol className="mt-3 grid gap-1 rounded-ui bg-surface-2 p-2">
        {view.lines!.map((text, i) => {
          const wrong = solution ? solution[0] === i : line === i;
          return (
            <li key={i}>
              <button
                type="button"
                data-drop={i}
                aria-pressed={line === i}
                aria-disabled={!!solution}
                onClick={() => !solution && put([i, fix])}
                className={`flex min-h-11 w-full items-start gap-3 rounded-ui border-[1.5px] px-3 py-2 text-left text-ui ${
                  wrong ? "border-text bg-surface" : `border-transparent ${solution ? "" : "hover:border-field"} ${dragging ? "border-dashed border-field" : ""}`
                }`}
              >
                <span aria-hidden="true" className="w-4 shrink-0 text-text-2 tabular-nums">
                  {i + 1}
                </span>
                <span className={`min-w-0 flex-1 ${view.code ? CODE : ""}`}>
                  {wrong && shownFix !== null ? (
                    <>
                      <s className="text-text-2">{text}</s>
                      <span className="mt-1 block font-semibold">
                        <span className="sr-only">Fixed: </span>
                        {label(shownFix)}
                      </span>
                    </>
                  ) : (
                    text
                  )}
                </span>
                {solution && !skipped && line === i && <Mark right={wrong} />}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-small font-bold">{solution ? "The fixes" : "Fixes to choose from"}</p>
      <div className="mt-2 grid justify-items-start gap-2">
        {view.bank.map((t) =>
          solution ? (
            <span key={t.key} className={`${TOKEN} gap-2 ${view.code ? CODE : ""} ${t.key === solution[1] ? "border-text" : "border-line font-normal text-text-2"}`}>
              {t.label}
              {t.key === solution[1] ? <Mark right /> : t.key === fix && <Mark right={false} />}
            </span>
          ) : (
            <button
              key={t.key}
              type="button"
              {...source(t.key)}
              aria-pressed={fix === t.key}
              onClick={() => put([line, t.key])}
              className={`${LOOSE} ${view.code ? CODE : ""} ${fix === t.key ? "border-text bg-surface-2" : ""}`}
            >
              {t.label}
            </button>
          ),
        )}
      </div>
    </>
  );
}

function Order({ view, solution, skipped, onAnswer }: Props) {
  const [keys, setKeys] = useState(() => view.bank.map((t) => t.key));
  const put = (next: string[]) => {
    setKeys(next);
    onAnswer(JSON.stringify(next));
  };
  const moveTo = (key: string, at: number) => {
    const rest = keys.filter((k) => k !== key);
    put([...rest.slice(0, at), key, ...rest.slice(at)]);
  };
  const { source } = useDrag((key, target) => moveTo(key, keys.indexOf(target)), !!solution);
  const label = (key: Slot) => view.bank.find((t) => t.key === key)?.label;
  const arrow = "grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2 aria-disabled:opacity-35";
  return (
    <>
      <p className={HINT}>{solution ? "The right order:" : "Drag these into order, or use the arrows. The first one goes at the top."}</p>
      <ol className="mt-3 grid gap-2">
        {(solution ? (solution as string[]) : keys).map((k, i) => {
          const { onPointerDown, ...rest } = source(k);
          return (
            <li
              key={k}
              data-drop={k}
              {...rest}
              // the whole row drags with a mouse; on touch only the grip does, so the page still scrolls
              onPointerDown={(e) => (e.pointerType === "mouse" || (e.target as Element).closest("[data-grip]")) && !(e.target as Element).closest("button") && onPointerDown(e)}
              className={`flex min-h-[52px] items-center gap-3 rounded-ui border-[1.5px] bg-surface pr-1 pl-3 ${solution ? "border-text" : "cursor-grab border-field select-none"}`}
            >
              {!solution && (
                <span data-grip aria-hidden="true" className="grid min-h-11 w-6 shrink-0 touch-none place-items-center text-text-2">
                  <DotsSixVerticalIcon size={20} />
                </span>
              )}
              {solution && (
                <span aria-hidden="true" className="shrink-0 text-text-2 tabular-nums">
                  {i + 1}
                </span>
              )}
              <span className={`min-w-0 flex-1 wrap-anywhere py-2 text-ui ${view.code ? CODE : ""}`}>{label(k)}</span>
              {solution ? (
                <span className="pr-3">{!skipped && (keys[i] === k ? <Mark right /> : <Had>{keys.indexOf(k) + 1}</Had>)}</span>
              ) : (
                <>
                  <button type="button" aria-disabled={i === 0} onClick={() => i > 0 && moveTo(k, i - 1)} className={arrow}>
                    <ArrowUpIcon size={20} aria-hidden="true" />
                    <span className="sr-only">Move up: {label(k)}</span>
                  </button>
                  <button type="button" aria-disabled={i === keys.length - 1} onClick={() => i < keys.length - 1 && moveTo(k, i + 1)} className={arrow}>
                    <ArrowDownIcon size={20} aria-hidden="true" />
                    <span className="sr-only">Move down: {label(k)}</span>
                  </button>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function Sort({ view, solution, skipped, onAnswer }: Props) {
  const [slots, put] = useSlots(view.bank.length, onAnswer);
  const [picked, setPicked] = useState<string | null>(null);
  const place = (key: string, bin: number | null) => {
    put(slots.map((s, i) => (view.bank[i].key === key ? bin : s)));
    setPicked(null);
  };
  const { source, dragging } = useDrag((key, target) => place(key, target === "bank" ? null : Number(target)), !!solution);
  const item = (t: Tok, onClick: () => void) => (
    <button key={t.key} type="button" {...source(t.key)} aria-pressed={picked === t.key} onClick={onClick} className={`${LOOSE} ${view.code ? CODE : ""} ${picked === t.key ? "border-text bg-surface-2" : ""}`}>
      {t.label}
    </button>
  );
  const loose = view.bank.filter((_, i) => slots[i] === null);
  return (
    <>
      {!solution && <p className={HINT}>Drag each one into its group. Or tap one, then tap the group.</p>}
      {!solution && loose.length > 0 && (
        <div data-drop="bank" className="mt-3 flex flex-wrap gap-2">
          {loose.map((t) => item(t, () => setPicked(picked === t.key ? null : t.key)))}
        </div>
      )}
      <div className={`mt-4 grid gap-3 ${view.bins!.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {view.bins!.map((bin, b) => (
          <div key={b} data-drop={b} className={`flex min-h-32 flex-col rounded-ui border-[1.5px] p-3 ${dragging || picked ? "border-text" : "border-field"}`}>
            {solution ? (
              <p className="py-2 font-bold">{bin}</p>
            ) : (
              <button type="button" aria-disabled={!picked} onClick={() => picked && place(picked, b)} className="min-h-11 rounded-ui text-left font-bold">
                {picked && <span className="sr-only">Put it in </span>}
                {bin}
              </button>
            )}
            <div className="mt-1 flex flex-1 flex-wrap content-start gap-2">
              {solution
                ? view.bank.map((t, i) =>
                    solution[i] === b ? (
                      <span key={t.key} className={`${TOKEN} gap-2 border-text ${view.code ? CODE : ""}`}>
                        {t.label}
                        {!skipped && (slots[i] === b ? <Mark right /> : <Had>{view.bins![slots[i] as number]}</Had>)}
                      </span>
                    ) : null,
                  )
                : view.bank.map((t, i) => (slots[i] === b ? item(t, () => (picked && picked !== t.key ? place(picked, b) : place(t.key, null))) : null))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
