"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { answerTask, startRecall } from "@/app/(app)/assess-actions";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BAR, BUTTON, GHOST, ONWARD, PRIMARY } from "@/components/ui/styles";
import { PASS } from "@/lib/assess/engine";
import { answered, begin, readAnyway, type Flow } from "@/lib/lesson-flow";
import { ideaProgress } from "@/lib/lesson-progress";

export type Screen =
  | { kind: "card"; section: string; title: string; body?: React.ReactNode; figure?: React.ReactNode; opensIdea: boolean; setLarge: boolean }
  | { kind: "task"; section: string; question: QuestionView };
export type Idea = { section: string; name: string; definition: React.ReactNode };

type Place = { flow: Flow; shares: number[]; missedTasks: number[]; movedBy?: "next" | "back"; note?: string };

export function Player({ slug, title, backHref, readHref, screens, reached, ideas }: { slug: string; title: string; backHref: string; readHref: string; screens: Screen[]; reached?: string; ideas: Idea[] }) {
  const [{ flow, shares, missedTasks, movedBy, note }, setPlace] = useState<Place>(() => {
    const flow = begin(screens, reached);
    return { flow, shares: ideaProgress(flow, screens), missedTasks: [] };
  });
  const [stopReachedEarlier] = useState(flow.at);
  const body = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const { at, stops } = flow;
  const stop = stops[at];
  const screen = stop && screens[stop.screen];
  const section = screen?.section;

  useEffect(() => {
    if (first.current) first.current = false;
    else {
      window.scrollTo(0, 0);
      body.current?.focus({ preventScroll: true });
    }
  }, [at]);
  useEffect(() => {
    if (section) markSection(slug, section).catch((e) => console.error("progress not saved:", e)); // the lesson goes on without it
  }, [slug, section]);

  const move = (by: 1 | -1, change = (f: Flow) => f, note?: string) =>
    setPlace((p) => {
      const changed = change(p.flow);
      const flow = { ...changed, at: changed.at + by };
      return { ...p, flow, shares: ideaProgress(flow, screens, p.shares), movedBy: by > 0 ? "next" : "back", note };
    });
  const next = () => move(1);
  const canGoBack = stops[at - 1]?.why === "read";
  const onCard = screen?.kind === "card";
  // reading by keyboard: Enter or the right arrow goes on, the left arrow goes back
  useEffect(() => {
    if (!onCard) return;
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if ((e.target as Element).closest("a, button, input, pre, [role=region]")) return; // it has its own use for the key
      if (e.key === "Enter" || e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft" && canGoBack) move(-1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  const submit = async (answer: string) => {
    const guess = stop.why === "try";
    const r = await answerTask((screen as Extract<Screen, { kind: "task" }>).question.slug, answer, guess);
    if (r.status !== "ok") return r;
    const { score, skipped } = r.feedback;
    const gradedLater = score === null;
    const right = gradedLater || score >= PASS;
    setPlace((p) => ({ ...p, missedTasks: [...p.missedTasks.filter((s) => s !== stop.screen), ...(right ? [] : [stop.screen])] }));
    if (guess && !right) move(1, (f) => answered(f, screens, false), `${skipped ? "" : score ? "Partly there. " : "Not yet. "}This is how it works. Then you try again.`);
    else setPlace((p) => ({ ...p, flow: answered(p.flow, screens, right) }));
    return r;
  };

  const doneInEarlierVisit = new Set(stops.slice(0, stopReachedEarlier).map((s) => screens[s.screen].section));
  const sections = [...new Set(screens.map((s) => s.section))];
  const here = section ? sections.indexOf(section) : -1;
  const earlier = !!screen && stops.slice(0, at).some((s) => s.screen === stop.screen && s.why !== "try");
  const intro = stop?.why === "try" ? "Try it first. A guess is fine." : stop?.why === "again" ? (earlier ? "Once more. You missed this one earlier." : "Now try it again.") : undefined;
  const knew = stop?.why === "try" && flow.skipped.some((s) => screens[s.screen].section === section);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[880px] flex-col px-4 md:min-h-[min(100dvh,820px)] md:px-6">
      <header className="sticky top-0 z-5 -mx-4 bg-ground px-4 pt-2 pb-3 md:-mx-6 md:px-6 md:pt-4">
        <div className="flex items-center gap-4">
          <h1 className="min-w-0 flex-1 truncate text-title">{title}</h1>
          <p className="shrink-0 text-small text-text-2 tabular-nums">{screen ? `Idea ${here + 1} of ${sections.length}` : "Recap"}</p>
          <Link href={backHref} aria-label="Leave the lesson. Your place is saved." className="grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
            <XIcon size={20} aria-hidden="true" />
          </Link>
        </div>
        <div aria-hidden="true" className="mt-1 flex gap-2">
          {sections.map((s, i) => (
            <span key={s} className={`h-2.5 flex-1 overflow-hidden bg-line ${i === here ? "shadow-[inset_0_0_0_1.5px_var(--accent-edge)]" : ""}`}>
              <span className={`block size-full origin-left transition-transform duration-300 ease-out ${i === here ? "bg-accent shadow-[inset_0_0_0_1.5px_var(--accent-edge)]" : "bg-text"}`} style={{ transform: `scaleX(${i === here ? Math.max(0.06, shares[i]) : shares[i]})` }} />
            </span>
          ))}
        </div>
      </header>

      <div ref={body} tabIndex={-1} data-screen={movedBy} className="flex flex-1 flex-col outline-none">
        {!screen ? (
          <Recap slug={slug} readHref={readHref} ideas={ideas.filter((i) => !doneInEarlierVisit.has(i.section))} known={new Set(flow.skipped.map((s) => screens[s.screen].section))} stillMissed={new Set(missedTasks.map((s) => screens[s].section))} />
        ) : screen.kind === "task" ? (
          <QuestionForm
            key={at}
            question={screen.question}
            intro={intro}
            submit={submit}
            onNext={next}
            nextLabel={() => "Continue"}
            verdictNote={knew && "You can do this already, so the lesson skips its explanation."}
            secondaryAction={
              knew && (
                <button type="button" onClick={() => move(1, (f) => readAnyway(f, screens))} className={`${BUTTON} ${GHOST} min-h-12`}>
                  Read it anyway
                </button>
              )
            }
          />
        ) : (
          <div key={at} className="flex flex-1 flex-col">
            <div className={`my-auto pt-6 pb-8 ${screen.figure && screen.body ? "grid items-center gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)]" : screen.figure ? "grid gap-y-6" : "max-w-[720px]"}`}>
              <div>
                {note && <p className="mb-4 text-text-2">{note}</p>}
                <h2 className={screen.opensIdea ? "text-display-sm md:text-display" : "text-title"}>{screen.title}</h2>
                {screen.body && <div className={`mt-4 [&_.reading>:last-child]:mb-0 md:mt-6 ${screen.setLarge && !screen.figure ? "[&_.reading]:text-say-sm md:[&_.reading]:text-say" : "md:[&_.reading]:text-card"}`}>{screen.body}</div>}
              </div>
              {screen.figure}
              <p className={screen.figure ? "" : "mt-4"}>
                <Link href={`${readHref}#s-${screen.section}`} className="inline-flex min-h-11 items-center text-small font-semibold text-text-2 underline">
                  Read more or ask the tutor
                </Link>
              </p>
            </div>
            <div data-bar className={BAR}>
              {canGoBack && (
                <button type="button" onClick={() => move(-1)} className={`${BUTTON} ${GHOST} min-h-12`}>
                  Back
                </button>
              )}
              <button type="button" onClick={next} className={`${BUTTON} ${PRIMARY} ${ONWARD}`}>
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Recap({ slug, readHref, ideas, known, stillMissed }: { slug: string; readHref: string; ideas: Idea[]; known: Set<string>; stillMissed: Set<string> }) {
  const lists = [
    { title: "Today you learned", of: ideas.filter((i) => !known.has(i.section) && !stillMissed.has(i.section)) },
    { title: "You already knew", of: ideas.filter((i) => known.has(i.section) && !stillMissed.has(i.section)) },
    { title: "Needs more practice", of: ideas.filter((i) => stillMissed.has(i.section)) },
  ].filter((l) => l.of.length > 0);
  return (
    <div className="flex flex-1 flex-col">
      <div className="my-auto grid gap-12 py-8">
        {lists.map((l, k) => (
          <section key={l.title} aria-label={l.title}>
            <h2 className={k ? "text-heading" : "text-display-sm md:text-display"}>{l.title}</h2>
            <ul className="mt-6">
              {l.of.map((c, i) => (
                <li key={c.name} className="flex gap-4 border-t border-line py-4">
                  <span aria-hidden="true" className={`mt-0.5 grid size-7 shrink-0 animate-cell place-items-center border-[1.5px] ${stillMissed.has(c.section) ? "border-field" : "border-text bg-text text-ground"}`} style={{ animationDelay: `${150 + i * 90}ms` }}>
                    {!stillMissed.has(c.section) && <CheckIcon size={20} weight="bold" />}
                  </span>
                  <div className="min-w-0 max-w-(--measure)">
                    <p className="text-title">{c.name}</p>
                    {c.definition}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="max-w-(--measure)">One thing left: a short checkpoint from memory. It adapts to your answers and finishes the lesson.</p>
      </div>
      <form data-bar action={startRecall.bind(null, slug)} className={BAR}>
        <Link href={readHref} className={`${BUTTON} ${GHOST} min-h-12`}>
          Full version
        </Link>
        <SubmitButton className={ONWARD}>Start the checkpoint</SubmitButton>
      </form>
    </div>
  );
}
