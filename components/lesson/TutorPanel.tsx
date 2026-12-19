"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { PaperPlaneRightIcon } from "@phosphor-icons/react/dist/ssr/PaperPlaneRight";
import { StopIcon } from "@phosphor-icons/react/dist/ssr/Stop";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { BUTTON, GHOST, INPUT } from "@/components/ui/styles";
import type { TutorCitation, TutorEvent, TutorGate } from "@/lib/ai/tutor";
import { Prose } from "./Reading";
import type { SectionMeta } from "./SectionNav";

const MAX = 2000;
export type TutorStart = { gate: TutorGate | null; left: number | null };
type Mode = "lesson" | "socratic";
type Answer = { role: "tutor"; text: string; citations: TutorCitation[] | null; stopped?: boolean };
type Msg = { role: "user"; text: string; quote?: string } | Answer;
type Ask = { sectionKey: string; message: string; quote: string };

/** Tutor state, kept by LessonLayout so the side panel, the side sheet and the bottom sheet show one conversation. */
export function useTutor(slug: string, start: TutorStart) {
  const [mode, setMode] = useState<Mode>("lesson");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<Ask | null>(null);
  const [gate, setGate] = useState(start.gate);
  const [left, setLeft] = useState(start.left);
  const [said, setSaid] = useState(""); // the one polite announcement per answer
  const [draft, setDraft] = useState("");
  const [quote, setQuote] = useState("");
  const thread = useRef<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  async function ask({ sectionKey, message, quote: q }: Ask) {
    const m = message.trim().slice(0, MAX);
    if (!m || busy || gate) return;
    setFailed(null);
    setSaid("");
    setBusy(true);
    setDraft("");
    setQuote("");
    setMessages((ms) => [...ms, { role: "user", text: m, quote: q || undefined }, { role: "tutor", text: "", citations: null }]);
    const patch = (f: (a: Answer) => Answer) => setMessages((ms) => [...ms.slice(0, -1), f(ms.at(-1) as Answer)]);
    const ac = new AbortController();
    abort.current = ac;
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonSlug: slug, sectionKey, mode, threadId: thread.current ?? undefined, message: m, selection: q || undefined }),
        signal: ac.signal,
      });
      if (!res.ok || !res.body) throw new Error(`tutor: ${res.status}`);
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = "";
      let done = false;
      for (;;) {
        const { value, done: end } = await reader.read();
        if (end) break;
        const lines = (buf + value).split("\n");
        buf = lines.pop()!;
        for (const l of lines.filter(Boolean)) {
          const e = JSON.parse(l) as TutorEvent;
          if (e.type === "delta") patch((a) => ({ ...a, text: a.text + e.text }));
          else if (e.type === "citations") patch((a) => ({ ...a, citations: e.items }));
          else if (e.type === "done") {
            done = true;
            if (e.threadId) thread.current = e.threadId;
          } else if (e.code === "error") throw new Error("tutor: error event");
          else {
            // a gate: nothing was asked, so the question goes back in the box
            setMessages((ms) => ms.slice(0, -2));
            setDraft(m);
            setQuote(q);
            setGate(e.code);
            if (e.code === "user_limit") setLeft(0);
            return;
          }
        }
      }
      if (!done) throw new Error("tutor: stream ended early");
      setLeft((n) => (n === null ? n : Math.max(0, n - 1)));
      setSaid("The tutor answered.");
    } catch {
      if (ac.signal.aborted) {
        patch((a) => ({ ...a, stopped: true })); // the server keeps the same partial answer
        setLeft((n) => (n === null ? n : Math.max(0, n - 1)));
      } else {
        setMessages((ms) => ms.slice(0, -1));
        setFailed({ sectionKey, message: m, quote: q });
      }
    } finally {
      setBusy(false);
      abort.current = null;
    }
  }

  const retry = () => {
    if (!failed) return;
    setMessages((ms) => ms.slice(0, -1)); // the unanswered question is asked again
    void ask(failed);
  };
  const stop = () => abort.current?.abort();
  return { mode, setMode, messages, busy, failed, gate, left, said, draft, setDraft, quote, setQuote, ask, retry, stop };
}

export type Tutor = ReturnType<typeof useTutor>;

const suggestions = (s: SectionMeta) => [
  `Explain "${s.title}" in simpler words`,
  `Give me a worked example for ${s.locator}`,
  `What is the key idea to remember from this section?`,
];

/** The tutor's panel (DESIGN.md "States"). Answers render as lesson-safe markdown; chips come only from the server. */
export function TutorPanel({
  t,
  section,
  heading = true,
  onClose,
}: {
  t: Tutor;
  section: SectionMeta | undefined;
  heading?: boolean;
  onClose?: () => void;
}) {
  const id = useId();
  const blocked = t.gate !== null;
  const empty = !t.draft.trim();
  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (section && !empty && !t.busy && !blocked) void t.ask({ sectionKey: section.key, message: t.draft, quote: t.quote });
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-3">
        {heading && <h2 className="mr-auto text-title">Tutor</h2>}
        <fieldset className="flex overflow-hidden rounded-ui border-[1.5px] border-field">
          <legend className="sr-only">Tutor mode</legend>
          {(["lesson", "socratic"] as const).map((m) => (
            <label
              key={m}
              className="flex min-h-9 cursor-pointer items-center px-3 text-label font-semibold has-checked:bg-text has-checked:text-ground has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-focus"
            >
              <input type="radio" name={`${id}-mode`} value={m} checked={t.mode === m} onChange={() => t.setMode(m)} className="sr-only" />
              {m === "lesson" ? "Lesson" : "Socratic"}
            </label>
          ))}
        </fieldset>
        {onClose && (
          <button type="button" aria-label="Close" onClick={onClose} className={`${BUTTON} ${GHOST} px-3`}>
            <XIcon size={20} aria-hidden="true" />
          </button>
        )}
      </div>
      {section && (
        <p className="mt-3 text-small text-text-2">
          Reading {section.locator}, {section.title}
        </p>
      )}
      {!blocked && t.left !== null && t.left <= 3 && (
        <p className="mt-1 text-small text-text-2 tabular-nums">
          {t.left} {t.left === 1 ? "question" : "questions"} left today
        </p>
      )}

      <div role="log" aria-live="off" aria-busy={t.busy} aria-label="Tutor conversation" className="mt-4 min-h-0 flex-1 overflow-y-auto">
        {t.messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="mb-4 ml-8 rounded-ui bg-surface-2 px-4 py-3 text-ui">
              <span className="mb-0.5 block text-label font-bold text-text-2">You</span>
              {m.quote && <p className="mb-1 line-clamp-3 text-small text-text-2">&ldquo;{m.quote}&rdquo;</p>}
              <p className="whitespace-pre-wrap">{m.text}</p>
            </div>
          ) : (
            <div key={i} className="mb-4">
              <span className="mb-0.5 block text-label font-bold text-text-2">Tutor</span>
              {m.citations?.length === 0 && <p className="text-small font-bold text-text-2">Tutor explanation (AI)</p>}
              {m.text ? <Prose markdown={m.text} images={false} className="text-ui [&>:last-child]:mb-0" /> : <p className="text-small text-text-2">Thinking…</p>}
              {m.stopped && <p className="mt-1 text-small font-semibold text-text-2">Stopped</p>}
              {!!m.citations?.length && (
                <ul aria-label="Sources" className="mt-2 flex flex-wrap gap-2">
                  {m.citations.map((c) => (
                    <li key={c.chunkId}>
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center rounded-ui border-[1.5px] border-line px-3 text-label font-semibold hover:border-field">
                          {c.title} {c.locator}
                        </a>
                      ) : (
                        <span className="inline-flex min-h-8 items-center rounded-ui border-[1.5px] border-line px-3 text-label font-semibold">
                          {c.title} {c.locator}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ),
        )}

        {!t.messages.length && !blocked && section && (
          <>
            <h3 id={`${id}-try`} className="text-small font-bold">
              Try asking
            </h3>
            <ul aria-labelledby={`${id}-try`} className="mt-2 grid gap-2">
              {suggestions(section).map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    onClick={() => void t.ask({ sectionKey: section.key, message: q, quote: "" })}
                    className="min-h-11 w-full rounded-ui border-[1.5px] border-line px-3 py-2 text-left text-small hover:border-field"
                  >
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {t.gate === "user_limit" && (
          <div className="text-small">
            <p className="font-semibold">You&apos;ve asked all of today&apos;s questions.</p>
            <p>Back at midnight (your time)</p>
            <p className="mt-2 text-text-2">Lessons and reading still work.</p>
          </div>
        )}
        {t.gate === "global_cap" && (
          <div className="text-small">
            <p className="font-semibold">AI features are paused until tomorrow</p>
            <p className="mt-2 text-text-2">Lessons and reading still work.</p>
          </div>
        )}
        {t.gate === "unverified" && (
          <p className="text-small">
            <Link href="/welcome" className="font-semibold underline">
              Finish setting up your account
            </Link>{" "}
            to use the tutor.
          </p>
        )}
        {t.gate === "source_not_ai_allowed" && <p className="text-small">The tutor can&apos;t read this book</p>}
      </div>

      {t.failed && (
        <div role="alert" className="mt-2 flex flex-wrap items-center gap-3 text-small">
          <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
          <p>
            Tutor didn&apos;t answer <span aria-hidden="true">·</span>
          </p>
          <button type="button" onClick={t.retry} className={`${BUTTON} ${GHOST}`}>
            Retry
          </button>
        </div>
      )}
      <p role="status" className="sr-only">
        {t.said}
      </p>

      <form onSubmit={submit} className="mt-3 border-t border-line pt-3">
        <label htmlFor={`${id}-ask`} className="mb-2 block text-label font-bold">
          Ask about this section
        </label>
        {t.quote && (
          <p className="mb-2 flex items-start gap-2 text-small text-text-2">
            <span className="line-clamp-2 min-w-0 flex-1">About: &ldquo;{t.quote}&rdquo;</span>
            <button type="button" aria-label="Remove the quote" onClick={() => t.setQuote("")} className="grid size-8 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
              <XIcon size={16} aria-hidden="true" />
            </button>
          </p>
        )}
        <div className="flex items-end gap-2">
          <textarea
            id={`${id}-ask`}
            data-tutor-ask
            value={t.draft}
            onChange={(e) => t.setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
            }}
            disabled={blocked}
            maxLength={MAX}
            rows={2}
            aria-describedby={blocked ? `${id}-why` : undefined}
            className={`${INPUT} min-h-11 flex-1 resize-none px-3 py-2 disabled:cursor-not-allowed disabled:opacity-45`}
          />
          {t.busy ? (
            <button type="button" onClick={t.stop} className={`${BUTTON} ${GHOST}`}>
              <StopIcon size={20} aria-hidden="true" />
              Stop
            </button>
          ) : (
            <button type="submit" aria-disabled={empty || blocked} className={`${BUTTON} ${GHOST}`}>
              <PaperPlaneRightIcon size={20} aria-hidden="true" />
              Ask
            </button>
          )}
        </div>
        {blocked && (
          <p id={`${id}-why`} className="mt-1 text-small text-text-2">
            The tutor is off for now.
          </p>
        )}
      </form>
    </div>
  );
}
