"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { answerTask, startRecall } from "@/app/(app)/assess-actions";
import { QuestionForm, type QuestionView } from "@/components/assess/QuestionForm";
import { IdeaMap, type Near } from "@/components/lesson/IdeaMap";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { BAR, BUTTON, GHOST, ONWARD, PRIMARY } from "@/components/ui/styles";
import type { AnswerRecord } from "@/lib/assess/answer-record";
import { PASS } from "@/lib/assess/engine";
import { signInPath } from "@/lib/auth/sign-in-path";
import { answered, begin, type Flow, type SavedPlace, type Stop } from "@/lib/lesson-flow";
import { ALL_PAGES_SEEN } from "@/lib/lesson-page";
import { furthestSection, ideaProgress } from "@/lib/lesson-progress";
import { tryTwice } from "@/lib/retry";

const SAVE_RETRY_DELAY_MS = 1500;
const MISSES_BEFORE_A_BREAK = 3;

function againIntro(earlier: Stop[], stop: Stop): string {
  const what = earlier.some((s) => s.question === stop.question) ? "Once more. You have seen this one before." : "Another question on an idea you missed.";
  const misses = earlier.filter((s) => s.screen === stop.screen).length;
  return misses < MISSES_BEFORE_A_BREAK ? what : `${what} You can also leave and come back to it later.`;
}

export type Screen = { section: string; page: string } & (
  | { kind: "card"; title: string; body?: React.ReactNode; figure?: React.ReactNode; opensIdea: boolean; setLarge: boolean }
  | { kind: "task"; question: QuestionView; spares: QuestionView[] }
);
export type Idea = { section: string; name: string; definition: React.ReactNode };

type OpenPage = { furthest: string; page: string };
type Place = { flow: Flow; shares: number[]; isAnswered: boolean; movedBy?: "next" | "back" };

const placeWhenLeft = new WeakMap<Screen[], Place>();

function moved(place: Place, by: 1 | -1, screens: Screen[]): Place {
  const flow = { ...place.flow, at: place.flow.at + by };
  return { flow, shares: ideaProgress(flow, screens, place.shares), isAnswered: false, movedBy: by > 0 ? "next" : "back" };
}

function comeBack(screens: Screen[]): Place | undefined {
  const left = placeWhenLeft.get(screens);
  return left && { ...(left.isAnswered ? moved(left, 1, screens) : left), movedBy: undefined };
}

export function Player({ slug, title, backHref, readHref, testOutHref, screens: screensAtStart, saved, owed, askedEarlier, ideas, map }: { slug: string; title: string; backHref: string; readHref: string; testOutHref?: string; screens: Screen[]; saved?: SavedPlace; owed: string[]; askedEarlier: string[]; ideas: Idea[]; map: { needs: Near[]; leads: Near[] } }) {
  const [screens] = useState(screensAtStart);
  const [place, setPlace] = useState<Place>(() => {
    const left = comeBack(screens);
    if (left) return left;
    const flow = begin(screens, saved, owed, askedEarlier);
    return { flow, shares: ideaProgress(flow, screens), isAnswered: false };
  });
  useEffect(() => {
    placeWhenLeft.set(screens, place);
  }, [place, screens]);
  const { flow, shares, movedBy } = place;
  const body = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const { at, stops } = flow;
  const stop = stops[at];
  const screen = stop && screens[stop.screen];
  const section = screen?.section;
  const question = screen?.kind === "task" ? [screen.question, ...screen.spares].find((q) => q.slug === stop.question)! : undefined;
  const sections = useMemo(() => [...new Set(screens.map((s) => s.section))], [screens]);

  useEffect(() => {
    if (first.current) first.current = false;
    else {
      window.scrollTo(0, 0);
      body.current?.focus({ preventScroll: true });
    }
  }, [at]);
  const address = usePathname();
  const [unsaved, setUnsaved] = useState<{ isSignedOut: boolean } | null>(null);
  const newest = useRef<OpenPage | null>(null);
  const isSaving = useRef(false);
  const savePlace = useCallback(async () => {
    if (isSaving.current) return;
    isSaving.current = true;
    let sent: OpenPage | null = null;
    while (newest.current && newest.current !== sent) {
      const send = () => {
        const now = newest.current!;
        sent = now;
        return markSection(slug, now.furthest, now.page);
      };
      try {
        const result = await tryTwice(send, SAVE_RETRY_DELAY_MS);
        setUnsaved(result === "saved" ? null : { isSignedOut: true });
      } catch (e) {
        console.error("progress not saved:", e);
        setUnsaved({ isSignedOut: false });
      }
    }
    isSaving.current = false;
  }, [slug]);
  const page = screen && stop.why !== "again" ? screen.page : ALL_PAGES_SEEN;
  useEffect(() => {
    const furthest = section ? furthestSection(sections, section, newest.current?.furthest ?? null) : newest.current?.furthest;
    if (!furthest) return;
    newest.current = { furthest, page };
    savePlace();
  }, [savePlace, section, sections, page]);

  const move = (by: 1 | -1) => setPlace((p) => moved(p, by, screens));
  const next = () => move(1);
  const canGoBack = stops[at - 1]?.why === "read";
  const onCard = screen?.kind === "card";
  useEffect(() => {
    if (!onCard) return;
    const key = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if ((e.target as Element).closest("a, button, input, pre, [role=region], [role=button]")) return;
      if (e.key === "Enter" || e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft" && canGoBack) move(-1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  const submit = async (answer: string, _tries: number, record: AnswerRecord) => {
    const r = await answerTask(question!.slug, answer, record);
    if (r.status !== "ok") return r;
    const { score } = r.feedback;
    const gradedLater = score === null;
    const right = gradedLater || score >= PASS;
    setPlace((p) => ({ ...p, flow: answered(p.flow, screens, right), isAnswered: true }));
    return r;
  };

  const sectionsIn = (some: Stop[]) => some.map((s) => screens[s.screen].section);
  const stillOpen = sectionsIn(stops.slice(flow.start));
  const doneInEarlierVisit = new Set(sectionsIn(stops.slice(0, flow.start)).filter((s) => !stillOpen.includes(s)));
  const learnedToday = ideas.filter((i) => !doneInEarlierVisit.has(i.section));
  const here = section ? sections.indexOf(section) : -1;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[1040px] flex-col px-4 md:min-h-[min(100dvh,820px)] md:px-6">
      <header className="sticky top-0 z-5 -mx-4 bg-ground px-4 pt-2 pb-3 md:-mx-6 md:px-6 md:pt-4">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
            <h1 className="truncate text-title">{title}</h1>
            <p className="shrink-0 text-small text-text-2 tabular-nums">{screen ? `Idea ${here + 1} of ${sections.length}` : "Recap"}</p>
          </div>
          <Link href={backHref} aria-label={unsaved ? "Leave the lesson. Your place isn't saved." : "Leave the lesson. Your place is saved."} className="grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
            <XIcon size={20} aria-hidden="true" />
          </Link>
        </div>
        <div aria-hidden="true" className="mt-1 flex gap-2">
          {sections.map((s, i) => (
            <span key={s} className={`h-2.5 flex-1 overflow-hidden rounded-full bg-line ${i === here ? "shadow-[inset_0_0_0_1.5px_var(--accent-edge)]" : ""}`}>
              <span className={`block size-full origin-left rounded-full transition-transform duration-300 ease-out ${i === here ? "bg-accent shadow-[inset_0_0_0_1.5px_var(--accent-edge)]" : "bg-text"}`} style={{ transform: `translateX(${100 * (i === here ? Math.max(0.06, shares[i]) : shares[i]) - 100}%)` }} />
            </span>
          ))}
        </div>
        {unsaved && (
          <div role="alert" className="mt-2 flex items-center gap-2 text-small">
            <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
            <p className="min-w-0 flex-1">{unsaved.isSignedOut ? "You're signed out, so your place wasn't saved." : "Your place in this lesson wasn't saved."}</p>
            {unsaved.isSignedOut ? (
              <Link href={signInPath(address)} className="inline-flex min-h-11 shrink-0 items-center rounded-ui px-2 font-semibold underline">
                Sign in
              </Link>
            ) : (
              <button type="button" onClick={savePlace} className="min-h-11 shrink-0 rounded-ui px-2 font-semibold underline">
                Save again
              </button>
            )}
          </div>
        )}
      </header>

      <div ref={body} tabIndex={-1} data-screen={movedBy} className="flex flex-1 flex-col outline-none">
        {!screen ? (
          <Recap slug={slug} readHref={readHref} map={map} names={ideas.map((i) => i.name)} ideas={learnedToday.length ? learnedToday : ideas} />
        ) : screen.kind === "task" ? (
          <QuestionForm
            key={at}
            question={question!}
            intro={stop.why === "again" ? againIntro(stops.slice(0, at), stop) : undefined}
            submit={submit}
            asksConfidence
            onNext={next}
            nextLabel={() => "Continue"}
          />
        ) : (
          <div key={at} className="flex flex-1 flex-col">
            <div className={`my-auto pt-6 pb-8 ${screen.figure && screen.body ? "grid items-center gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,528px)] lg:gap-x-12" : screen.figure ? "grid gap-y-6" : "max-w-[720px]"}`}>
              <div className={screen.figure && screen.body ? "md:self-end" : ""}>
                <h2 className={screen.opensIdea ? "text-display-sm text-balance md:text-display" : "text-heading"}>{screen.title}</h2>
                {screen.body && <div className={`mt-4 [&_.reading>:last-child]:mb-0 md:mt-6 ${screen.setLarge && !screen.figure ? "[&_.reading]:text-say-sm md:[&_.reading]:text-say" : "md:[&_.reading]:text-card"}`}>{screen.body}</div>}
              </div>
              {screen.figure && <div className={screen.body ? "md:col-start-2 md:row-span-2 md:row-start-1" : ""}>{screen.figure}</div>}
              <p className={`flex flex-wrap gap-x-6 ${!screen.figure ? "mt-4" : screen.body ? "md:-mt-3 md:self-start" : ""}`}>
                <Link href={`${readHref}#s-${screen.section}`} className="inline-flex min-h-11 items-center text-small font-semibold text-text-2 underline">
                  Read more
                </Link>
                {at === 0 && testOutHref && (
                  <Link href={testOutHref} className="inline-flex min-h-11 items-center text-small font-semibold text-text-2 underline">
                    I know this already
                  </Link>
                )}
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

function Recap({ slug, readHref, ideas, map, names }: { map: { needs: Near[]; leads: Near[] }; names: string[]; slug: string; readHref: string; ideas: Idea[] }) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="my-auto grid gap-12 py-8">
        <section aria-label="Today you learned">
          <h2 className="text-display-sm md:text-display">Today you learned</h2>
          <ul className="mt-6">
            {ideas.map((c, i) => (
              <li key={c.name} className="flex gap-4 border-t border-line py-4">
                <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 animate-cell place-items-center rounded-full border-[1.5px] border-good bg-good text-ground" style={{ animationDelay: `${150 + i * 90}ms` }}>
                  <CheckIcon size={20} weight="bold" />
                </span>
                <div className="min-w-0 max-w-(--measure)">
                  <p className="text-title">{c.name}</p>
                  {c.definition}
                </div>
              </li>
            ))}
          </ul>
        </section>
        <IdeaMap needs={map.needs} here={names} leads={map.leads} />
        <p className="max-w-(--measure)">One thing left: a short checkpoint from memory. It adapts to your answers and finishes the lesson.</p>
      </div>
      <form data-bar action={startRecall.bind(null, slug)} className={BAR}>
        <Link href={readHref} className={`${BUTTON} ${GHOST} min-h-12`}>
          Full version
        </Link>
        <SubmitButton className={`${ONWARD} max-sm:px-2`}>Start the checkpoint</SubmitButton>
      </form>
    </div>
  );
}
