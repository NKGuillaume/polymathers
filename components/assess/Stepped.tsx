"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import type { AnswerResult, Feedback } from "@/app/(app)/assess-actions";
import { checkStep, noteConfidence, type Confidence, type StepResult } from "@/app/(app)/step-actions";
import { CodeLine } from "@/components/lesson/Code";
import { Plane } from "@/components/lesson/Plane";
import { BAR, BUTTON, GHOST, INPUT, ONWARD, PRIMARY } from "@/components/ui/styles";
import type { AnswerRecord } from "@/lib/assess/answer-record";
import { PASS } from "@/lib/assess/engine";
import { SKIP } from "@/lib/assess/rule";
import type { Plane as PlaneData } from "@/lib/content/plane";
import { encodeKeys, encodePoint, NOTHING_WRONG, type PartData } from "@/lib/content/step-parts";
import { TYPED } from "@/lib/content/task";
import { HELP, HELP_SAYS, noteAnswer, useVisit } from "@/lib/help";
import { saysCorners, saysMachine } from "@/lib/matrix";
import type { Point } from "@/lib/plane";
import { Mark, TOKEN } from "./pieces";
import { Order } from "./Task";
import { useAnswerRecord } from "./useAnswerRecord";
import { LESSON_CHANGED, NOT_SENT, Problem, REJECTED, Verdict } from "./Verdict";

type Piece = { key: string; text: string; label: React.ReactNode };
type PartOf<P> = P extends PartData ? Omit<P, "ask" | "bank"> & { ask: React.ReactNode; bank: Piece[] } : never;
export type PartView = PartOf<PartData>;
type Kind<K extends PartView["kind"]> = Extract<PartView, { kind: K }>;
export type SteppedView = { plane?: PlaneData; code?: string[]; confidence: boolean; solved: React.ReactNode[]; parts: PartView[] };
type Checked = Extract<StepResult, { status: "ok" }> & { answer: string };
type Props = {
  question: { slug: string; prompt: React.ReactNode };
  view: SteppedView;
  intro?: string;
  submit: (answer: string, tries: number, record: AnswerRecord) => Promise<AnswerResult>;
  onNext: () => void;
  nextLabel: (f: Feedback) => string;
  onMoved?: () => void;
  asksConfidence?: boolean;
};

const SURE: { level: Confidence; label: string }[] = [{ level: "low", label: "Low" }, { level: "medium", label: "Medium" }, { level: "high", label: "High" }];
const UNKNOWN_LINE = "I can’t tell whether that line works, so it doesn’t count against you. Pick the missing piece instead.";
const ROW = "flex min-h-12 w-full items-center gap-3 rounded-ui border-[1.5px] px-4 py-2.5 text-left text-ui transition-colors duration-(--duration)";
const SHORT_OPTION = 12;
const LONGEST_LINE = 200;
const LONGEST_NUMBER = 20;
const DOUBLE_TAP_MS = 400;

const pointFrom = (answer: string) => answer.split(",").map(Number) as Point;
const lookOf = (isRight: boolean, isChosen: boolean, isChecked: boolean) =>
  isChecked && isRight ? "border-good bg-good-soft" : isChecked && isChosen ? "border-wrong bg-wrong-soft" : isChosen ? "border-accent-edge bg-accent-soft" : `border-field bg-surface ${isChecked ? "text-text-2" : "hover:bg-surface-2"}`;

function Choices({ part, answer, checked, onAnswer }: { part: Kind<"choice">; answer: string; checked?: Checked; onAnswer: (answer: string) => void }) {
  const chosen = answer && answer !== SKIP ? answer.split(",") : [];
  const right = checked?.right.split(",") ?? [];
  const choose = (key: string) => {
    if (part.take === 1) return onAnswer(key);
    onAnswer(encodeKeys(chosen.includes(key) ? chosen.filter((one) => one !== key) : [...chosen, key].slice(-part.take)));
  };
  const isShort = part.bank.length % 2 === 0 && part.bank.every((option) => option.text.length <= SHORT_OPTION);
  return (
    <div className={`mt-3 grid gap-2 ${isShort ? "grid-cols-2" : ""}`}>
      {part.bank.map((option) => {
        const isChosen = chosen.includes(option.key);
        const isRight = right.includes(option.key);
        return (
          <button key={option.key} type="button" aria-pressed={isChosen} aria-disabled={!!checked} onClick={() => !checked && choose(option.key)} className={`${ROW} ${lookOf(isRight, isChosen, !!checked)}`}>
            <span className="min-w-0 flex-1">{option.label}</span>
            {checked && (isRight ? <Mark right /> : isChosen && <Mark right={false} />)}
          </button>
        );
      })}
    </div>
  );
}

function FixLine({ part, answer, checked, isTyped, line, onAnswer }: { part: Kind<"fix">; answer: string; checked?: Checked; isTyped: boolean; line: string; onAnswer: (answer: string) => void }) {
  const id = useId();
  const labelOf = (key: string) => part.bank.find((piece) => piece.key === key)?.text;
  const [before, after] = part.text.split("{{}}");
  if (isTyped && !checked)
    return (
      <div className="mt-3">
        <label htmlFor={id} className="text-small text-text-2">
          Type the whole line, fixed.
        </label>
        <input id={id} value={answer.slice(TYPED.length)} placeholder={line.trim()} onChange={(e) => onAnswer(e.target.value.trim() ? TYPED + e.target.value : "")} maxLength={LONGEST_LINE} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} className={`${INPUT} mt-2 font-[ui-monospace,Consolas,monospace]`} />
      </div>
    );
  const typed = answer.startsWith(TYPED) ? answer.slice(TYPED.length) : null;
  const shown = checked ? labelOf(checked.right) : labelOf(answer);
  return (
    <div className="mt-3">
      {typed !== null && (
        <p className="mb-2 flex items-center gap-2">
          <span className="min-w-0"><CodeLine text={typed} /></span>
          <Mark right={!!checked?.isRight} />
        </p>
      )}
      <p className="rounded-ui bg-surface-2 p-3 font-[ui-monospace,Consolas,monospace] text-label leading-loose wrap-anywhere md:text-ui md:leading-loose">
        {before}
        <span className={`mx-0.5 inline-block min-w-16 rounded-ui border-[1.5px] px-2 text-center font-semibold ${checked ? "border-good bg-good-soft" : shown ? "border-accent-edge bg-accent-soft" : "border-dashed border-field"}`}>{shown ?? <><span className="sr-only">gap</span>&nbsp;</>}</span>
        {after}
      </p>
      {typed === null && (
        <div role="group" aria-label="Pieces for the gap" className="mt-3 flex flex-wrap gap-2">
          {part.bank.map((piece) => (
            <button key={piece.key} type="button" aria-pressed={answer === piece.key} aria-disabled={!!checked} onClick={() => !checked && onAnswer(piece.key)} className={`${TOKEN} gap-2 font-[ui-monospace,Consolas,monospace] ${lookOf(checked?.right === piece.key, answer === piece.key, !!checked)}`}>
              {piece.text}
              {checked && (checked.right === piece.key ? <Mark right /> : answer === piece.key && <Mark right={false} />)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function CodeLines({ code, answer, checked, isAsked, isLog, onAnswer }: { code: string[]; answer: string; checked?: Checked; isAsked: boolean; isLog: boolean; onAnswer: (answer: string) => void }) {
  const row = (line: number, label: React.ReactNode) => {
    const isChosen = answer === String(line);
    const isRight = checked?.right === String(line);
    const look = checked || isChosen ? (isRight || isChosen ? lookOf(isRight, isChosen, !!checked) : "border-transparent") : `border-transparent ${isAsked ? "hover:border-field" : ""}`;
    const body = (
      <>
        {line !== NOTHING_WRONG && <span className="w-4 shrink-0 text-small text-text-2 tabular-nums">{line}</span>}
        <span className="min-w-0 flex-1">{label}</span>
        {checked && (isRight ? <Mark right /> : isChosen && <Mark right={false} />)}
      </>
    );
    const className = `flex w-full items-center gap-2 rounded-ui border-[1.5px] px-2 py-1 text-left ${look}`;
    return isAsked ? (
      <button type="button" aria-pressed={isChosen} onClick={() => onAnswer(String(line))} className={`${className} min-h-11`}>
        {body}
      </button>
    ) : (
      <div className={className}>{body}</div>
    );
  };
  return (
    <div className="rounded-ui bg-surface p-2">
      <ol className="grid gap-0.5">
        {code.map((text, i) => <li key={i}>{row(i + 1, <CodeLine text={text} />)}</li>)}
      </ol>
      {!isLog && (isAsked || (checked && [checked.right, answer].includes(String(NOTHING_WRONG)))) && <div className="mt-1 border-t border-line pt-1">{row(NOTHING_WRONG, <span className="text-ui">Nothing’s wrong</span>)}</div>}
    </div>
  );
}

const partName = ({ kind }: PartView, isLog: boolean) => (kind === "line" ? (isLog ? "Tap a line of the log." : "Tap a line of the code, or “Nothing’s wrong”.") : kind === "place" ? "You can also tap a spot, or use the arrow keys." : null);

export function Stepped({ question, view, intro, submit, onNext, nextLabel, onMoved, asksConfidence = false }: Props) {
  const id = useId();
  const page = usePathname();
  const { help } = useVisit(page);
  const [helpHere] = useState(help);
  const { form, recordFor } = useAnswerRecord();
  const [checks, setChecks] = useState<Checked[]>([]);
  const [draft, setDraft] = useState("");
  const [sure, setSure] = useState<Confidence | null>(null);
  const [mustPick, setMustPick] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [busy, startTransition] = useTransition();
  const newest = useRef<HTMLDivElement>(null);
  const shownAt = useRef(0);
  const { parts, plane, code } = view;
  const at = checks.length;
  const now = parts[at] as PartView | undefined;
  const hasConfidence = asksConfidence && view.confidence;
  const isAsking = !hasConfidence || sure !== null || at > 0;
  const shownParts = parts.slice(0, at + 1);
  const linePart = parts.findIndex((part) => part.kind === "line");
  const fixedLine = code && linePart >= 0 && checks[linePart] ? Number(checks[linePart].right) : NOTHING_WRONG;
  const isLog = parts.some((part) => part.kind === "line" && part.isLog);
  const isTyped = helpHere === HELP.none && !mustPick;
  const isLineFound = linePart < 0 || at > linePart;
  const isDraftWhole = now?.kind === "choice" ? draft.split(",").filter(Boolean).length === now.take : !!draft;

  useEffect(() => {
    shownAt.current = performance.now();
    if (at === 0 || at >= parts.length) return;
    newest.current?.focus({ preventScroll: true });
    newest.current?.scrollIntoView({ block: "nearest" });
  }, [at, parts.length]);

  const change = (answer: string) => {
    if (busy) return;
    setDraft(answer);
    setError(null);
  };
  const finish = async (all: Checked[]) => {
    const answers = all.map((one) => one.answer);
    const whole = answers.every((answer) => answer === SKIP) ? SKIP : JSON.stringify(answers);
    const record = recordFor(whole);
    const result = await submit(whole, 0, record);
    if (result.status === "ok") {
      if (sure) noteConfidence(record.answerId, sure).catch((e) => console.error("confidence not saved:", e));
      noteAnswer(page, (result.feedback.score ?? 0) >= PASS);
      setFeedback(result.feedback);
    } else if (result.status === "rejected") setError(REJECTED[result.reason]);
    else if (result.status === "moved" && onMoved) onMoved();
    else setError(LESSON_CHANGED);
  };
  const send = (answer: string) => {
    if (busy || feedback || (!isAsking && answer !== SKIP) || (answer === SKIP && performance.now() - shownAt.current < DOUBLE_TAP_MS)) return;
    if (now && answer !== SKIP && !isDraftWhole) return setError(REJECTED.empty);
    setError(null);
    startTransition(async () => {
      try {
        if (!now) return await finish(checks);
        const result = await checkStep(question.slug, at, answer);
        if (result.status === "ok") {
          const all = [...checks, { ...result, answer }];
          setChecks(all);
          setDraft("");
          setMustPick(false);
          if (all.length === parts.length) await finish(all);
        } else if (result.status === "unknown") {
          setMustPick(true);
          setDraft("");
          setError(UNKNOWN_LINE);
        } else setError(result.status === "moved" ? LESSON_CHANGED : REJECTED[result.status]);
      } catch {
        setError(NOT_SENT);
      }
    });
  };

  const answerOf = (i: number) => checks[i]?.answer ?? (i === at ? draft : "");
  const picture = plane && drawn();
  function drawn() {
    const placeAt = shownParts.findLastIndex((part) => part.kind === "place");
    const place = placeAt >= 0 ? (parts[placeAt] as Kind<"place">) : null;
    const check = placeAt >= 0 ? checks[placeAt] : undefined;
    const tip = place && (answerOf(placeAt) && answerOf(placeAt) !== SKIP ? pointFrom(answerOf(placeAt)) : place.start);
    const moving: PlaneData["arrows"] = !place || !tip ? [] : check
      ? [...(check.isRight || check.answer === SKIP ? [] : [{ at: tip, tone: "wrong" as const, t: "You" }]), { at: pointFrom(check.right), tone: "good" as const, t: place.t }]
      : [{ at: tip, tone: "active" as const, t: place.t }];
    const choice = now?.kind === "choice" && now.take === 1 && isAsking && now.bank.every((piece) => piece.text.length === 1 && plane!.arrows.some((arrow) => arrow.t === piece.text)) ? now : null;
    const arrows = plane!.arrows.map((arrow) => `${arrow.t ?? "An arrow"} ends ${arrow.at[0]} across, ${arrow.at[1]} up`);
    const stars = plane!.stars.map((star) => `${star.t ?? "A star"} is at ${star.at[0]} across, ${star.at[1]} up`);
    const lines = (plane!.lines ?? []).map((line) => `${line.t ?? "A line"} holds every spot where ${line.x} × across + ${line.y} × up = ${line.is}`);
    const { machine } = plane!;
    const bent = !machine ? [] : machine.shape === "none" ? [saysMachine(machine)] : [saysCorners(machine.shape, { columns: machine.columns, shift: machine.shift ?? [0, 0] })];
    return (
      <Plane
        plane={{ ...plane!, arrows: [...plane!.arrows, ...moving] }}
        help={place ? Math.max(HELP.grid, helpHere) : helpHere}
        alt={`A grid from the middle. ${[...arrows, ...stars, ...lines, ...bent].join(". ")}.`}
        tips={place && tip && !check && isAsking ? [{ at: tip, name: place.t, onMove: (to) => change(encodePoint(to)) }] : []}
        choose={choice ? { names: choice.bank.map((piece) => piece.text), chosen: choice.bank.find((piece) => piece.key === draft)?.text ?? "", onChoose: (name) => change(choice.bank.find((piece) => piece.text === name)!.key) } : undefined}
      />
    );
  }

  const body = (part: PartView, i: number) => {
    const checked = checks[i] as Checked | undefined;
    const answer = answerOf(i);
    if (part.kind === "choice") return <Choices part={part} answer={answer} checked={checked} onAnswer={change} />;
    if (part.kind === "fix") return <FixLine part={part} answer={answer} checked={checked} isTyped={isTyped} line={code?.[fixedLine - 1] ?? ""} onAnswer={change} />;
    if (part.kind === "order") return <div inert={busy}><Order view={{ format: "order", code: false, isLoose: part.isLoose, use: part.use, bank: part.bank }} labelledBy={`${id}-ask-${i}`} solution={checked ? (JSON.parse(checked.right) as string[]) : null} skipped={checked?.answer === SKIP} onAnswer={change} /></div>;
    if (part.kind === "number")
      return (
        <div className="mt-3 flex items-center gap-3">
          <input aria-labelledby={`${id}-ask-${i}`} value={answer === SKIP ? "" : answer} readOnly={!!checked} onChange={(e) => change(e.target.value)} autoComplete="off" maxLength={LONGEST_NUMBER} className={`${INPUT} max-w-40 tabular-nums`} />
          {checked && !checked.isRight && <span className="font-semibold tabular-nums">Answer: {checked.right}</span>}
          {checked && <Mark right={checked.isRight} />}
        </div>
      );
    return checked ? null : <p className="mt-2 text-small text-text-2">{partName(part, isLog)}</p>;
  };

  const howSure = (
    <div role="group" aria-labelledby={`${id}-sure`} className="mt-3">
      <p id={`${id}-sure`} className="text-small font-bold">
        {sure ? "How sure you were" : "Think of your answer first. How sure are you? This never changes your score."}
      </p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {SURE.map(({ level, label }) => (
          <button key={level} type="button" aria-pressed={sure === level} aria-disabled={at > 0} onClick={() => at === 0 && !busy && setSure(level)} className={`min-h-11 rounded-ui border-[1.5px] px-3 text-small font-semibold ${sure === level ? "border-accent-edge bg-accent-soft" : "border-field bg-surface"} ${at > 0 ? "" : "hover:bg-surface-2"}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <form
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        send(draft);
      }}
      className="flex flex-1 flex-col pt-6 md:pt-12"
    >
      {intro && <p className="mb-3 text-text-2">{intro}</p>}
      <div id={`${id}-q`} className="max-w-[760px] font-semibold md:text-card [&_.reading>:last-child]:mb-0">
        {question.prompt}
      </div>
      <div className={`mt-6 grid gap-x-12 gap-y-6 ${plane || code ? "md:grid-cols-2" : "max-w-[760px]"}`}>
        {(plane || code) && (
          <div className="min-w-0 md:sticky md:top-28 md:self-start">
            {picture && <div className="figure max-w-[528px]">
                {picture}
                {HELP_SAYS[helpHere] && <p className="mt-2 text-small text-text-2">{HELP_SAYS[helpHere]}</p>}
              </div>}
            {code && <CodeLines code={code} answer={answerOf(linePart)} checked={checks[linePart]} isAsked={now?.kind === "line" && isAsking} isLog={isLog} onAnswer={change} />}
          </div>
        )}
        <div className="grid min-w-0 content-start gap-6">
          {shownParts.map((part, i) => {
            const checked = checks[i] as Checked | undefined;
            return (
              <div key={i} ref={i === shownParts.length - 1 ? newest : undefined} tabIndex={-1} role="group" aria-labelledby={`${id}-ask-${i}`} className="min-w-0 scroll-mt-28 scroll-mb-24 outline-none">
                <p id={`${id}-ask-${i}`} className="font-semibold">
                  {parts.length > 1 && isLineFound && <span className="mr-2 text-small font-normal text-text-2 tabular-nums">{`${i + 1} of ${parts.length}`}</span>}
                  {part.ask}
                </p>
                {i === 0 && hasConfidence && (at === 0 || sure) && howSure}
                {isAsking && body(part, i)}
                {checked && (checked.note || parts.length > 1) && (
                  <div role="status" className="mt-3 animate-verdict text-ui">
                    {checked.note && <p>{checked.note}</p>}
                    {parts.length > 1 && (
                      <p className={checked.note ? "mt-1" : ""}>
                        <span className="font-semibold">{checked.isRight ? "Yes. " : "The answer: "}</span>
                        {checked.reply}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {isAsking && !feedback && helpHere >= HELP.solved && (
            <div className="rounded-ui bg-surface-2 p-4 text-ui">
              <p className="font-semibold">Steps that work here</p>
              <ol className="mt-2 list-decimal pl-5">{view.solved.map((line, i) => <li key={i}>{line}</li>)}</ol>
            </div>
          )}
        </div>
      </div>

      {error && <Problem id={`${id}-err`} reason={error} page={page} />}
      {feedback && <div className="max-w-[760px]"><Verdict feedback={feedback} format="steps" unit={null} onNext={onNext} /></div>}

      <div aria-hidden="true" className="min-h-6 flex-1" />
      <div data-bar className={`${BAR} flex-wrap`}>
        {feedback ? (
          <button type="button" onClick={onNext} className={`${BUTTON} ${PRIMARY} ${ONWARD}`}>
            {nextLabel(feedback)}
          </button>
        ) : (
          <>
            {now && (
              <button type="button" onClick={() => send(SKIP)} aria-disabled={busy} className={`${BUTTON} ${GHOST} min-h-12 whitespace-nowrap max-sm:px-3`}>
                I don&apos;t know yet
              </button>
            )}
            <button type="submit" aria-disabled={busy || !isAsking || (!!now && !isDraftWhole)} className={`${BUTTON} ${PRIMARY} ${ONWARD}`}>
              {busy ? "Checking…" : now ? "Check" : "Send again"}
            </button>
          </>
        )}
      </div>
    </form>
  );
}
