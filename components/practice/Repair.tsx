"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BUTTON, GHOST, INPUT, PRIMARY } from "@/components/ui/styles";
import type { Kind, Request, Result, present } from "@/lib/repair/grade";

const DAY = 86_400_000;
const HINTS = 3;
const MAX_HISTORY = 30;
const SECOND_MISS = 2;
const TRANSFER = 2;
const labels = ["Find the fault", "Try a fresh one", "Apply it elsewhere"];
type Draft = { line: number | null; answer: string };
type RecordEntry = { index: number; at: number; delay: number; hints: number; misses: string[]; success: boolean };
const empty: Draft = { line: null, answer: "" };
const initial = {
  index: 0, verified: "", draft: empty, undo: [] as Draft[], hints: 0, misses: [] as string[],
  history: [] as RecordEntry[], feedback: null as Result | null, paused: false,
};
type State = typeof initial;
type Props = {
  storageKey: string;
  kind: Kind;
  cases: ReturnType<typeof present>[];
  check: (request: Request) => Promise<Result>;
};

function restore(key: string): State {
  const raw = localStorage.getItem(key);
  if (!raw) return initial;
  const value = JSON.parse(raw);
  if (!value || !labels[value.index] || typeof value.draft?.answer !== "string" ||
      ![value.history, value.undo, value.misses].every(Array.isArray)) return initial;
  return value;
}

function nextCase(state: State) {
  const unseen = labels.findIndex((_, index) => index !== state.index && !state.history.some(row => row.index === index));
  if (unseen >= 0) return unseen;
  const needsPractice = state.history.findLast(row =>
    row.index !== state.index && (!row.success || row.hints || row.misses.length) &&
    !state.history.some(later => later.index === row.index && later.at > row.at && later.success && !later.hints && !later.misses.length));
  return needsPractice?.index ?? (state.index + 1) % labels.length;
}

export function Repair({ storageKey, kind, cases, check }: Props) {
  const [saved, setSaved] = useState<State | null>(null);
  const [offline, setOffline] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const status = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const previous = restore(storageKey);
        const latest = previous.history.at(-1);
        const ready = latest && Date.now() - latest.at >= DAY;
        if (ready && (previous.feedback?.complete || previous.paused)) {
          const index = nextCase(previous);
          const resumed = { ...initial, index, history: previous.history };
          setSaved(resumed);
          localStorage.setItem(storageKey, JSON.stringify(resumed));
        } else setSaved(previous);
      }
      catch { setOffline(true); setSaved(initial); }
    });
  }, [storageKey]);
  if (!saved) return <p role="status" className="p-6">Opening practice…</p>;
  const state = saved;
  const { index, draft, feedback, hints, misses, history, undo, paused } = state;
  const item = cases[index];
  const math = kind === "expression";
  const done = feedback?.complete;
  const supported = hints > 0 || misses.length > 0;
  const probe = !done && feedback?.probe;
  const corrected = done || feedback?.stage === "verify" || feedback?.stage === "boundary";
  const next = nextCase(state);
  const previous = history.at(-1);
  const selected = "border-accent-edge bg-accent-soft";
  const save = (update: Partial<State>) => {
    const changed = { ...state, ...update };
    setSaved(changed);
    setError("");
    try { localStorage.setItem(storageKey, JSON.stringify(changed)); }
    catch { setOffline(true); }
  };
  function change(update: Partial<Draft>) {
    save({ verified: "", draft: { ...draft, ...update }, undo: [...undo, draft].slice(-MAX_HISTORY), feedback: null });
  }
  function start(at: number) {
    save({ ...initial, index: at, history });
    requestAnimationFrame(() => heading.current?.focus());
  }
  async function submit(stage: Request["stage"], answer = draft.answer) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await check({ kind, index, stage, line: stage === "hint" ? hints : draft.line, repair: draft.answer, verified: state.verified, answer });
      const errors = result.miss ? [...misses, result.miss] : misses;
      const repeated = !!result.miss && errors.filter(m => m === result.miss).length >= SECOND_MISS;
      const at = Date.now();
      const entry = { index, at, delay: previous ? at - previous.at : 0, hints, misses: errors, success: !!result.complete };
      const update: Partial<State> = {
        verified: stage === "verify" && result.stage === "boundary" ? answer : state.verified,
        hints: hints + Number(stage === "hint"), misses: errors, feedback: result, paused: repeated,
        draft: result.corrected ? { ...draft, answer: result.corrected } : draft,
      };
      if (repeated) {
        const worked = await check({ kind, index, stage: "hint", line: HINTS - 1, answer: "" });
        update.feedback = { stage: "repair", message: result.message + " " + worked.message };
      }
      if (repeated || result.complete) {
        update.history = [...history, entry].slice(-MAX_HISTORY);

      }
      save(update);
    } catch {
      setError("We couldn’t check that. Your work is still here. Try again.");
    } finally {
      setBusy(false);
      requestAnimationFrame(() => status.current?.focus());
    }
  }
  return (
    <div className="mx-auto max-w-[680px] px-4 pt-5 pb-24 md:px-6 md:pt-10">
      <Link className="inline-flex min-h-11 items-center text-small font-semibold underline" href="/practice">Back to practice</Link>
      <p className="mt-4 text-small font-semibold text-text-2">{math ? "Expression repair" : "Algorithm repair"} · {labels[index]}</p>
      <h1 ref={heading} tabIndex={-1} className="mt-2 text-display-sm">{math ? index === TRANSFER ? "Check the hourly rate" : "Check the derivative" : "Repair the search"}</h1>
      <p className="mt-3 text-read">{item.prompt}</p>
      <p className="mt-3 rounded-ui bg-surface-2 p-3">{item.evidence}</p>
      <fieldset disabled={busy} className="mt-5 min-w-0">
        <legend className="font-semibold">{corrected ? "Your repair" : math ? "Select the faulty term" : "Select the faulty line"}</legend>
        <div className={math ? "mt-2 flex flex-wrap gap-2" : "mt-2 grid gap-1 rounded-ui border border-line bg-surface p-1"}>
          {item.lines.map((line, i) => {
            const active = draft.line === i;
            const shown = active && corrected ? draft.answer : line;
            return <button type="button" key={i} aria-pressed={active} disabled={!!probe || done || paused}
              aria-label={math ? "Term " + (i + 1) + ", " + (active && corrected ? "repaired, " + shown : item.spoken?.[i] + ", " + line) : undefined}
              onClick={() => change({ line: i })}
              className={`flex min-h-11 min-w-0 items-center gap-2 rounded-ui border px-2 text-left ${active ? corrected ? "border-good bg-good-soft" : selected : math ? "border-field bg-surface" : "border-transparent hover:border-field"}`}>
              {!math && <span className="text-small text-text-2"><span className="sr-only">Line </span>{i + 1}<span className="sr-only">, </span></span>}
              <span className={`min-w-0 wrap-anywhere whitespace-pre-wrap ${math ? "px-2 text-title" : "font-mono text-[13px] sm:text-ui"}`}>{shown}</span>
            </button>;
          })}
        </div>
        {draft.line !== null && draft.answer && <p className="mt-3 wrap-anywhere text-small">Replace <strong>{item.lines[draft.line]}</strong> with <strong>{draft.answer}</strong></p>}
        {!probe && !done && !paused && <>
          {draft.line !== null && <>
          <p className="mt-5 font-semibold">Choose a replacement</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.choices.map(option => <button key={option} type="button" aria-pressed={draft.answer === option}
              className={`${BUTTON} ${draft.answer === option ? selected : GHOST} ${math ? "text-title" : "font-mono wrap-anywhere whitespace-pre-wrap"}`}
              onClick={() => change({ answer: option })}>{option}</button>)}
          </div>
          {math && <label className="mt-4 block text-small">Or enter one term, like {index === TRANSFER ? "3*t^2" : "3*x^2"}
            <input autoComplete="off" spellCheck={false} maxLength={32} className={INPUT + " mt-1"} value={draft.answer} onChange={e => change({ answer: e.target.value })} />
          </label>}
          </>}
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={BUTTON + " " + PRIMARY} disabled={draft.line === null || !draft.answer.trim()} onClick={() => submit("repair")}>Check repair</button>
            <button type="button" className={BUTTON + " " + GHOST} disabled={!undo.length} onClick={() => save({ draft: undo.at(-1)!, undo: undo.slice(0, -1), feedback: null })}>Undo</button>
            {hints < HINTS && <button type="button" className={BUTTON + " " + GHOST} onClick={() => submit("hint")}>{hints === HINTS - 1 ? "Worked example" : "Hint " + (hints + 1)}</button>}
          </div>
        </>}
        <div role="status" tabIndex={-1} ref={status} className="mt-4 scroll-mt-6">
          {busy ? "Checking…" : error || (feedback && <p className="rounded-ui bg-surface p-4">{feedback.message}</p>)}
        </div>
        {probe && <>
          <p className="mt-4 font-semibold">{probe.question}</p>
          <div className="mt-2 flex flex-wrap gap-2">{probe.answers.map(option =>
            <button type="button" className={BUTTON + " " + GHOST} key={option} onClick={() => submit(feedback!.stage, option)}>{option}</button>)}</div>
        </>}
        {(done || paused) && <div className="mt-4">
          <h2 className="text-title">{paused ? "Take a break or try a different case" : supported ? "Solved with support" : "Solved independently"}</h2>
          <p className="mt-2">You can stop here. Come back tomorrow for another case.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link className={BUTTON + " " + PRIMARY} href="/practice">Finish for today</Link>
            <button type="button" className={BUTTON + " " + GHOST} onClick={() => start(next)}>{history.some(row => row.index === next) ? "Review another case" : next === TRANSFER ? "Apply it elsewhere" : "Try a fresh one"}</button>
            {paused && <button type="button" className={BUTTON + " " + GHOST} onClick={() => save({ paused: false, feedback: null })}>Retry this case</button>}
          </div>
        </div>}
      </fieldset>
      <p className="mt-6 text-small text-text-2">{offline ? "Storage unavailable. Keep this page open to continue." : "Saved on this device. This practice leaves your checkpoint grade unchanged."}</p>
      {!!history.length && <details className="mt-2 text-small"><summary className="min-h-11 cursor-pointer py-3">Practice history</summary>
        {history.toReversed().map(row => <p key={row.at}>{new Date(row.at).toLocaleDateString()} · {labels[row.index]} · {row.success ? row.hints || row.misses.length ? "With support" : "Independent" : "Needs practice"} · {row.hints} hints · {row.misses.length} misses</p>)}
      </details>}
    </div>
  );
}
