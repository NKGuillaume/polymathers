"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr/ArrowUp";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { DotsSixVerticalIcon } from "@phosphor-icons/react/dist/ssr/DotsSixVertical";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { TYPED, type Solution, type TaskFormat } from "@/lib/content/task";

type Tok = { key: string; label: React.ReactNode };
export type TaskView = { format: TaskFormat; code: boolean; typed?: true; digits?: boolean[]; use?: number; parts?: { glued: string; lines: React.ReactNode[] }[]; lines?: React.ReactNode[]; bins?: React.ReactNode[]; bank: Tok[] };
type Slot = string | number | null;
export type Retry = { wrong: number[]; note: React.ReactNode; bank: boolean; sent: string };
type Props = { view: TaskView; labelledBy: string; solution: Solution | null; skipped: boolean; wrong?: number[]; retry?: Retry | null; onAnswer: (answer: string) => void };

const TOKEN = "inline-flex min-h-11 max-w-full wrap-anywhere items-center rounded-ui border-[1.5px] px-3 py-2 text-left text-ui font-semibold";
const LOOSE = `${TOKEN} cursor-grab any-pointer-coarse:pl-1 border-field bg-surface select-none hover:bg-surface-2 active:cursor-grabbing`;
const MONO = "font-[ui-monospace,Consolas,monospace]";
const CODE = `${MONO} whitespace-pre-wrap wrap-anywhere`;
const Had = ({ children }: { children: React.ReactNode }) => (
  <span className="flex min-w-0 items-center gap-2 text-label font-normal text-text-2">
    <span>{children}</span>
    <Mark right={false} />
  </span>
);
const HINT = "mt-6 text-small text-text-2";

const Text = ({ code, children }: { code: boolean; children: React.ReactNode }) =>
  code && typeof children === "string"
    ? children.split("\n").map((line, i) => (
        <span key={i} className={`code-line ${MONO}`} style={{ "--in": line.length - line.trimStart().length } as React.CSSProperties}>
          {line.trimStart()}
        </span>
      ))
    : children;

const Grip = ({ className = "grid" }: { className?: string }) => (
  <span data-grip aria-hidden="true" className={`${className} min-h-11 w-7 shrink-0 cursor-grab touch-none place-items-center self-stretch text-text-2`}>
    <DotsSixVerticalIcon size={20} />
  </span>
);
const Piece = ({ children }: { children: React.ReactNode }) => (
  <>
    <Grip className="-my-2 hidden any-pointer-coarse:grid" />
    <span className="min-w-0">{children}</span>
  </>
);

export const startsDrag = (pointerType: string, isOnGrip: boolean) => pointerType !== "touch" || isOnGrip;

type Bit = { gap: number } | { text: React.ReactNode };
export function rowsOf(parts: { lines: React.ReactNode[] }[]): Bit[][] {
  const rows: Bit[][] = [[]];
  parts.forEach((part, i) => {
    if (i) rows[rows.length - 1].push({ gap: i - 1 });
    part.lines.forEach((text, k) => {
      if (k) rows.push([]);
      if (text) rows[rows.length - 1].push({ text });
    });
  });
  return rows;
}

export function arrange(placed: string[], key: string, target: string, use: number): string[] {
  const rest = placed.filter((k) => k !== key);
  if (target === "out") return rest;
  const isNew = rest.length === placed.length;
  if (target === "end") return isNew && placed.length >= use ? placed : [...rest, key];
  const at = placed.indexOf(target);
  if (at < 0) return placed;
  if (isNew && placed.length >= use) return placed.map((k) => (k === target ? key : k));
  return [...rest.slice(0, at), key, ...rest.slice(at)];
}

function useDrag(onDrop: (key: string, target: string) => void, locked: boolean) {
  const [drag, setDrag] = useState<{ key: string; x: number; y: number } | null>(null);
  const moved = useRef(false);
  const source = (key: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (locked || e.button !== 0) return;
      moved.current = false;
      if (!startsDrag(e.pointerType, !!(e.target as Element).closest("[data-grip]"))) return;
      const from = { x: e.clientX, y: e.clientY };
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

const Mark = ({ right }: { right: boolean }) => (right ? <CheckIcon size={16} weight="bold" aria-label="Right" className="shrink-0 text-good" /> : <XIcon size={16} weight="bold" aria-label="Not right" className="shrink-0 text-wrong" />);

export function Task(p: Props) {
  const Body = { blanks: Blanks, fix: Fix, order: Order, sort: Sort }[p.view.format];
  return (
    <div role="group" aria-labelledby={p.labelledBy}>
      <Body {...p} />
    </div>
  );
}

function useSlots(size: number, onAnswer: Props["onAnswer"]) {
  const [slots, setSlots] = useState<Slot[]>(() => Array(size).fill(null));
  const put = (next: Slot[]) => {
    setSlots(next);
    onAnswer(next.includes(null) ? "" : JSON.stringify(next));
  };
  return [slots, put] as const;
}

const typedIn = (slot: Slot) => typeof slot === "string" && slot.startsWith(TYPED);

function Blanks({ view, solution, skipped, wrong, retry, onAnswer }: Props) {
  const parts = view.parts!;
  const count = parts.length - 1;
  const rows = rowsOf(parts);
  const [slots, put] = useSlots(count, onAnswer);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const opened = useRef<number | null>(null);
  const noteId = useId();
  const note = useRef<HTMLDivElement>(null);
  const place = (key: string, at: number) => put(slots.map((s, i) => (i === at ? key : s === key ? null : s)));
  const set = (at: number, slot: Slot) => put(slots.map((s, i) => (i === at ? slot : s)));
  const { source, dragging } = useDrag((key, target) => place(key, Number(target)), !!solution);
  const label = (key: Slot) => (typedIn(key) ? String(key).slice(TYPED.length) : view.bank.find((t) => t.key === key)?.label);
  const sent = retry ? (JSON.parse(retry.sent) as Slot[]) : [];
  const missed = (i: number) => !!retry?.wrong.includes(i) && slots[i] === sent[i];
  const open = (i: number) => slots[i] === null || missed(i);
  const input = (i: number) => root.current?.querySelector<HTMLElement>(`[data-gap="${i}"]`);

  useEffect(() => {
    if (!retry) return;
    root.current?.querySelector<HTMLElement>(`[data-gap="${retry.wrong[0]}"]`)?.focus({ preventScroll: true });
    note.current?.scrollIntoView({ block: "nearest" });
  }, [retry]);
  useEffect(() => {
    if (opened.current === null) return;
    root.current?.querySelector<HTMLElement>(`[data-gap="${opened.current}"]`)?.focus();
    opened.current = null;
  }, [slots]);

  const enter = (e: React.KeyboardEvent<HTMLInputElement>, i: number) => {
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    const after = slots.findIndex((_, j) => j > i && (!retry || open(j)));
    const next = after >= 0 ? after : slots.indexOf(null);
    if (next >= 0) input(next)?.focus();
    else e.currentTarget.form?.requestSubmit();
  };

  const gap = (i: number) => {
    const has = slots[i];
    const room = view.code ? "mx-0.5" : parts[i + 1].glued ? "ml-1 mr-0.5" : "mx-1.5";
    if (solution) {
      const right = wrong ? !wrong.includes(i) : has === solution[i];
      return (
        <span className={`${room} my-1 inline-flex max-w-[calc(100%-1rem)] indent-0 flex-wrap wrap-anywhere items-center gap-x-2 rounded-ui border-[1.5px] ${skipped ? "border-text bg-surface" : right ? "border-good bg-good-soft" : "border-wrong bg-wrong-soft"} px-3 py-2 align-middle leading-normal font-semibold whitespace-pre-wrap`}>
          {has !== null && !right && !skipped && (
            <>
              <Mark right={false} />
              <s className="font-normal text-text-2">{label(has)}</s>
            </>
          )}
          {right && !skipped ? label(has) : label(solution[i])}
          {!skipped && right && <Mark right />}
        </span>
      );
    }
    if (view.typed && (has === null || typedIn(has))) {
      const text = String(label(has) ?? "");
      const marked = !!retry?.wrong.includes(i);
      return (
        <span className={`${room} my-1 inline-flex relative max-w-[calc(100%-0.5rem)] indent-0 items-center align-middle leading-normal`}>
          <input
            data-gap={i}
            data-drop={i}
            inputMode={view.digits?.[i] ? "numeric" : undefined}
            aria-label={`Gap ${i + 1} of ${count}`}
            value={text}
            onChange={(e) => set(i, e.target.value.trim() ? TYPED + e.target.value : null)}
            onFocus={() => setActive(i)}
            onKeyDown={(e) => enter(e, i)}
            {...(missed(i) && { "aria-invalid": true, "aria-describedby": noteId })}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint={i === count - 1 ? "go" : "next"}
            maxLength={80}
            style={{ width: `calc(${Math.max(5, text.length + 1)}ch + ${marked ? 3 : 1.75}rem)` }}
            className={`min-h-11 max-w-full min-w-0 scroll-my-24 rounded-ui border-[1.5px] bg-surface pl-3 ${marked ? "pr-8" : "pr-3"} text-ui font-semibold ${dragging ? "border-text" : "border-field"}`}
          />
          {missed(i) && (
            <span className="pointer-events-none absolute right-2.5">
              <Mark right={false} />
            </span>
          )}
        </span>
      );
    }
    return (
      <button
        type="button"
        data-gap={i}
        data-drop={i}
        onClick={() => {
          if (has === null) return;
          if (view.typed) opened.current = i;
          set(i, null);
        }}
        className={`${room} my-1 inline-flex min-h-11 max-w-[calc(100%-1rem)] min-w-20 wrap-anywhere items-center justify-center rounded-ui border-[1.5px] px-3 py-1 indent-0 align-middle leading-normal font-semibold whitespace-pre-wrap ${
          has !== null ? "border-accent-edge bg-accent-soft" : `border-dashed border-field ${dragging ? "bg-surface" : ""}`
        }`}
      >
        <span className="sr-only">Gap {i + 1}: </span>
        {has !== null ? label(has) : <span className="sr-only">empty</span>}
      </button>
    );
  };

  return (
    <div ref={root}>
      {!solution && <p className={HINT}>{view.typed ? "Type what belongs in each gap. Enter takes you to the next one." : "Drag each piece into its gap, or tap to place it."}</p>}
      {view.code ? (
        <div className="mt-3 rounded-ui bg-surface-2 p-3 text-label leading-[1.7] md:p-6 md:text-ui md:leading-[1.7]">
          {rows.map((row, n) => {
            const head = row[0] && "text" in row[0] ? String(row[0].text) : "";
            return (
              <span key={n} className={`code-line ${MONO}`} style={{ "--in": head.length - head.trimStart().length } as React.CSSProperties}>
                {row.length ? row.map((bit, k) => <Fragment key={k}>{"gap" in bit ? gap(bit.gap) : k ? bit.text : head.trimStart()}</Fragment>) : "\u00a0"}
              </span>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 rounded-ui bg-surface-2 p-4 text-read md:p-6">
          {rows.map((row, n) => (
            <div key={n} className={rows.length === 1 ? "leading-[3.25]" : row.some((bit) => "gap" in bit) ? "leading-[3]" : "min-h-[0.75em] py-1"}>
              {row.map((bit, k) =>
                "gap" in bit ? (
                  <Fragment key={k}>
                    <span className="whitespace-nowrap">
                      {gap(bit.gap)}
                      {parts[bit.gap + 1].glued}
                    </span>
                    {parts[bit.gap + 1].glued && " "}
                  </Fragment>
                ) : (
                  <Fragment key={k}>{bit.text}</Fragment>
                ),
              )}
            </div>
          ))}
        </div>
      )}
      {!solution && retry && (
        <div key={retry.sent} ref={note} id={noteId} role="alert" className="mt-4 scroll-mb-[92px] animate-verdict">
          <p className="flex items-center gap-2 font-semibold">
            <XIcon size={20} weight="bold" aria-hidden="true" className="shrink-0 text-wrong" />
            {retry.wrong.length === 1 ? "One gap is not right yet." : `${retry.wrong.length} gaps are not right yet.`}
          </p>
          {retry.note && <div className="mt-2 [&_.reading>:last-child]:mb-0">{retry.note}</div>}
          <p className="mt-2 text-small text-text-2">{retry.bank ? "Your next answer counts. You can type it, or take a piece from below. With a piece, the question comes back later." : "Nothing is saved yet. Change it and check again."}</p>
        </div>
      )}
      {!solution && (!view.typed || retry?.bank) && (
        <div role={view.typed && "group"} aria-label={view.typed && "Pieces to choose from"} className="mt-4 flex flex-wrap gap-2">
          {view.bank.map((t) => {
            const used = slots.includes(t.key);
            return (
              <button
                key={t.key}
                type="button"
                {...source(t.key)}
                aria-disabled={used}
                onClick={() => {
                  if (used) return;
                  const free = !view.typed ? slots.indexOf(null) : open(active) ? active : slots.findIndex((_, i) => open(i));
                  if (free >= 0) place(t.key, free);
                  else if (view.typed) place(t.key, active);
                }}
                className={`${LOOSE} ${view.code ? CODE : ""} ${used ? "opacity-35" : ""}`}
              >
                <Piece>{t.label}</Piece>
              </button>
            );
          })}
        </div>
      )}
    </div>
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
                  wrong ? (solution ? "border-text bg-surface" : "border-accent-edge bg-accent-soft") : `border-transparent ${solution ? "" : "hover:border-field"} ${dragging ? "border-dashed border-field" : ""}`
                }`}
              >
                <span aria-hidden="true" className="w-4 shrink-0 text-text-2 tabular-nums">
                  {i + 1}
                </span>
                <span className={`min-w-0 flex-1 wrap-anywhere ${view.code ? "text-label md:text-ui" : ""}`}>
                  {wrong && shownFix !== null ? (
                    <>
                      <s className="text-text-2">
                        <Text code={view.code}>{text}</Text>
                      </s>
                      <span className="mt-1 block font-semibold">
                        <span className="sr-only">Fixed: </span>
                        <Text code={view.code}>{label(shownFix)}</Text>
                      </span>
                    </>
                  ) : (
                    <Text code={view.code}>{text}</Text>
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
            <span key={t.key} className={`${TOKEN} gap-2 ${view.code ? CODE : ""} ${t.key === solution[1] ? "border-good bg-good-soft" : "border-line font-normal text-text-2"}`}>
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
              className={`${LOOSE} ${view.code ? CODE : ""} ${fix === t.key ? "border-accent-edge bg-accent-soft" : ""}`}
            >
              <Piece>{t.label}</Piece>
            </button>
          ),
        )}
      </div>
    </>
  );
}

function Order({ view, solution, skipped, onAnswer }: Props) {
  const use = view.use ?? view.bank.length;
  const spare = view.use !== undefined;
  const thing = view.code ? "line" : "step";
  const [placed, setPlaced] = useState<string[]>(() => (spare ? [] : view.bank.map((t) => t.key)));
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const focus = useRef<string[]>([]);
  const id = useId();
  const loose = view.bank.filter((t) => !placed.includes(t.key));
  const full = placed.length === use;
  const label = (key: Slot) => view.bank.find((t) => t.key === key)?.label;

  useEffect(() => {
    const next = focus.current.map((s) => root.current?.querySelector<HTMLElement>(s)).find(Boolean);
    focus.current = [];
    next?.focus({ preventScroll: true });
  }, [placed]);

  const put = (key: string, target: string) => {
    const next = arrange(placed, key, target, use);
    setPlaced(next);
    setSaid(next.includes(key) ? `Now ${thing} ${next.indexOf(key) + 1}.` : "Taken out.");
    onAnswer(next.length === use ? JSON.stringify(next) : "");
  };
  const { source, dragging } = useDrag(put, !!solution);
  const add = (key: string) => {
    if (full) return;
    const after = loose[loose.findIndex((t) => t.key === key) + 1] ?? loose[loose.length - 2];
    focus.current = after ? [`[data-add="${after.key}"]`] : [`[data-take="${key}"]`];
    put(key, "end");
  };
  const take = (key: string) => {
    const i = placed.indexOf(key);
    focus.current = [`[data-take="${placed[i + 1] ?? placed[i - 1]}"]`, `[data-add="${key}"]`];
    put(key, "out");
  };
  const move = (key: string, by: 1 | -1) => {
    const target = placed[placed.indexOf(key) + by];
    if (!target) return;
    focus.current = [`[data-move="${key}${by}"]`];
    put(key, target);
  };
  const row = (key: string) => {
    const { onPointerDown, ...rest } = source(key);
    return {
      ...rest,
      onPointerDown: (e: React.PointerEvent) => {
        if (!(e.target as Element).closest("[data-move]")) onPointerDown(e);
      },
    };
  };
  const words = `block min-w-0 flex-1 py-2 text-left wrap-anywhere ${view.code ? "text-label md:text-ui" : "text-ui"}`;
  const arrow = "grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2 aria-disabled:opacity-35";
  const PANEL = "mt-2 grid gap-1 rounded-ui bg-surface-2 p-1.5";

  if (solution) {
    const extra = placed.filter((k) => !solution.includes(k));
    return (
      <>
        <p id={`${id}-in`} className="mt-6 text-small font-bold">{`The right ${view.code ? "program" : "order"}`}</p>
        <ol aria-labelledby={`${id}-in`} className={PANEL}>
          {(solution as string[]).map((k, i) => (
            <li key={k} className="flex min-h-11 flex-wrap items-center gap-x-3 rounded-ui bg-surface px-3 sm:flex-nowrap">
              <span aria-hidden="true" className="w-4 shrink-0 text-text-2 tabular-nums">
                {i + 1}
              </span>
              <span className={words}>
                <Text code={view.code}>{label(k)}</Text>
              </span>
              {!skipped && (placed[i] === k ? <Mark right /> : <span className="max-sm:basis-full max-sm:pb-2 max-sm:pl-7">{placed.includes(k) ? <Had>You: {placed.indexOf(k) + 1}</Had> : <Had>You left it out</Had>}</span>)}
            </li>
          ))}
        </ol>
        {!skipped && extra.length > 0 && (
          <>
            <p id={`${id}-extra`} className="mt-4 text-small font-bold">
              You used, but it does not belong
            </p>
            <ul aria-labelledby={`${id}-extra`} className="mt-2 grid gap-1">
              {extra.map((k) => (
                <li key={k} className="flex min-h-11 flex-wrap items-center gap-x-3 rounded-ui border-[1.5px] border-line px-3 text-text-2 sm:flex-nowrap">
                  <s className={words}>
                    <Text code={view.code}>{label(k)}</Text>
                  </s>
                  <span className="max-sm:basis-full max-sm:pb-2">
                    <Had>You: {placed.indexOf(k) + 1}</Had>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </>
    );
  }
  return (
    <div ref={root}>
      <p className={HINT}>
        {spare ? `Not every piece belongs. Tap one to add it, tap it again to take it out. Drag it or use the arrows to move it.` : "Drag these into order, or use the arrows. The first one goes at the top."}
      </p>
      <div className="mt-4 flex items-baseline justify-between gap-4 text-small">
        <p id={`${id}-in`} className="font-bold">
          {view.code ? "Your program" : "Your order"}
        </p>
        <p role="status" className="text-text-2 tabular-nums">
          {spare && `${placed.length} of ${use} placed`}
          <span className="sr-only"> {said}</span>
        </p>
      </div>
      <div className={`${PANEL} ${dragging ? "shadow-[inset_0_0_0_1.5px_var(--field)]" : ""}`} data-drop="end">
        <ol aria-labelledby={`${id}-in`} className="grid gap-1">
          {placed.map((k, i) => (
            <li key={k} data-drop={k} {...row(k)} className="flex min-h-11 items-center rounded-ui border-[1.5px] border-transparent bg-surface select-none hover:border-field">
              <Grip />
              {spare ? (
                <button type="button" data-take={k} onClick={() => take(k)} className={`${words} min-h-11 rounded-ui`}>
                  <span className="sr-only">Take out: </span>
                  <Text code={view.code}>{label(k)}</Text>
                </button>
              ) : (
                <span className={words}>
                  <Text code={view.code}>{label(k)}</Text>
                </span>
              )}
              <button type="button" data-move={`${k}-1`} aria-disabled={i === 0} onClick={() => move(k, -1)} className={arrow}>
                <ArrowUpIcon size={20} aria-hidden="true" />
                <span className="sr-only">Move up: {label(k)}</span>
              </button>
              <button type="button" data-move={`${k}1`} aria-disabled={i === placed.length - 1} onClick={() => move(k, 1)} className={arrow}>
                <ArrowDownIcon size={20} aria-hidden="true" />
                <span className="sr-only">Move down: {label(k)}</span>
              </button>
            </li>
          ))}
        </ol>
        {!full && (
          <p className="flex min-h-11 items-center rounded-ui border-[1.5px] border-dashed border-field px-7 text-small text-text-2">
            {placed.length ? `The next ${thing} goes here` : `Tap the first ${thing} below, or drag it here`}
          </p>
        )}
      </div>
      {spare && (
        <div data-drop="out" className="pt-6">
          <div className="flex items-baseline justify-between gap-4 text-small">
            <p id={`${id}-out`} className="font-bold">
              Not used
            </p>
            {full && <p className="text-text-2">To swap, take one out</p>}
          </div>
          <ul aria-labelledby={`${id}-out`} className="mt-2 grid gap-1">
            {loose.map((t) => (
              <li key={t.key} {...row(t.key)} className={`flex min-h-11 items-center rounded-ui border-[1.5px] border-field bg-surface select-none hover:bg-surface-2 ${full ? "border-line text-text-2" : ""}`}>
                <Grip />
                <button type="button" data-add={t.key} aria-disabled={full} onClick={() => add(t.key)} className={`${words} min-h-11 rounded-ui`}>
                  <span className="sr-only">Add: </span>
                  <Text code={view.code}>{t.label}</Text>
                </button>
                <PlusIcon size={20} aria-hidden="true" className={`mx-3 shrink-0 ${full ? "opacity-35" : ""}`} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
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
    <button key={t.key} type="button" {...source(t.key)} aria-pressed={picked === t.key} onClick={onClick} className={`${LOOSE} ${view.code ? CODE : ""} ${picked === t.key ? "border-accent-edge bg-accent-soft" : ""}`}>
      <Piece>{t.label}</Piece>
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
      <div className={`mt-4 grid grid-cols-1 gap-3 ${view.bins!.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {view.bins!.map((bin, b) => (
          <div key={b} data-drop={b} className={`flex min-h-32 min-w-0 flex-col wrap-anywhere rounded-ui border-[1.5px] p-3 ${dragging || picked ? "border-text" : "border-field"}`}>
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
                      <span key={t.key} className={`${TOKEN} gap-2 ${skipped ? "border-text" : slots[i] === b ? "border-good bg-good-soft" : "flex-wrap border-wrong bg-wrong-soft"} ${view.code ? CODE : ""}`}>
                        <span className="min-w-0">{t.label}</span>
                        {!skipped && (slots[i] === b ? <Mark right /> : <Had>You: {view.bins![slots[i] as number]}</Had>)}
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
