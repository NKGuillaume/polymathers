"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { answerPractice, answerStretch, morePractice, type PracticeBatch } from "@/app/(app)/assess-actions";
import { QuestionForm } from "@/components/assess/QuestionForm";
import { BUTTON, PRIMARY } from "@/components/ui/styles";
import { PASS } from "@/lib/assess/engine";

const WHY = {
  weak: "You missed this idea before.",
  due: "Due for review.",
  stretch: "Challenge: you haven't learned this idea yet, but you know what it builds on. Your answer doesn't count.",
};
const SCREEN = "mx-auto flex min-h-full w-full max-w-[720px] snap-start snap-always flex-col px-4 outline-none md:px-6";

export function PracticeFeed({ start }: { start: PracticeBatch }) {
  const [cards, setCards] = useState(start.cards);
  const [tail, setTail] = useState<"idle" | "loading" | "failed">("idle");
  const [count, setCount] = useState({ answered: 0, right: 0 });
  const seen = useRef(start.seen);
  const loading = useRef(false);
  const wanted = useRef<number | null>(null);
  const feed = useRef<HTMLDivElement>(null);

  const more = async () => {
    if (loading.current) return;
    loading.current = true;
    setTail("loading");
    try {
      const batch = await morePractice(seen.current);
      seen.current = batch.seen;
      setCards((old) => [...old, ...batch.cards]);
      setTail(batch.cards.length ? "idle" : "failed");
    } catch {
      setTail("failed");
    } finally {
      loading.current = false;
    }
  };
  const go = (i: number) => {
    const el = feed.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView();
    el?.focus({ preventScroll: true });
  };
  useEffect(() => {
    if (wanted.current === null || wanted.current >= cards.length) return;
    go(wanted.current);
    wanted.current = null;
  }, [cards]);
  const empty = cards.length === 0;
  useEffect(() => {
    const f = feed.current;
    if (!f) return;
    let last = 0;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const sameSpin = e.timeStamp - last < 150;
      last = e.timeStamp;
      const all = [...f.children] as HTMLElement[];
      const i = all.findLastIndex((c) => c.offsetTop <= f.scrollTop + 1);
      const inside = e.deltaY > 0 ? f.scrollTop + f.clientHeight < all[i].offsetTop + all[i].offsetHeight - 1 : f.scrollTop > all[i].offsetTop + 1;
      if (inside) return;
      e.preventDefault();
      if (!sameSpin) all[i + Math.sign(e.deltaY)]?.scrollIntoView();
    };
    f.addEventListener("wheel", wheel, { passive: false });
    return () => f.removeEventListener("wheel", wheel);
  }, [empty]);

  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-[720px] items-center gap-4 px-4 py-3 md:px-6">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-title">Endless practice</h1>
            <p className="text-small text-text-2">
              {count.answered ? (
                <>
                  <span className="tabular-nums">{count.answered}</span> answered, <span className="tabular-nums">{count.right}</span> right
                </>
              ) : (
                "Ideas you miss and reviews that are due come up more often."
              )}
            </p>
          </div>
          <Link href="/today" aria-label="Leave practice" className="grid size-11 shrink-0 place-items-center rounded-ui hover:bg-surface-2">
            <XIcon size={20} aria-hidden="true" />
          </Link>
        </div>
        <nav aria-label="Repair practice" className="mx-auto flex max-w-[720px] gap-5 px-4 text-small font-semibold md:px-6">
          <Link className="inline-flex min-h-11 items-center underline" href="/practice/repair?kind=expression">Fix an expression</Link>
          <Link className="inline-flex min-h-11 items-center underline" href="/practice/repair?kind=algorithm">Fix an algorithm</Link>
        </nav>
      </header>

      {empty ? (
        <div className="mx-auto w-full max-w-[720px] px-4 py-8 md:px-6">
          <h2 className="text-heading">Nothing to practise yet</h2>
          <p className="mt-3">Questions come from lessons you have started. Start one, then come back.</p>
          <Link href="/pathways" className={`${BUTTON} ${PRIMARY} mt-6`}>
            Choose a pathway
          </Link>
        </div>
      ) : (
        <div
          ref={feed}
          role="feed"
          aria-label="Questions"
          aria-busy={tail === "loading"}
          onScroll={(e) => {
            const f = e.currentTarget;
            if (tail === "idle" && f.scrollHeight - f.scrollTop < 3.5 * f.clientHeight) more();
          }}
          className="relative min-h-0 flex-1 snap-y snap-mandatory overflow-x-hidden overflow-y-auto overscroll-contain scroll-smooth"
        >
          {cards.map((c, i) => (
            <article key={i} tabIndex={-1} aria-label={`Question ${i + 1}`} aria-posinset={i + 1} aria-setsize={-1} className={SCREEN}>
              <p className="pt-3 text-small text-text-2">
                From{" "}
                <Link href={`/lesson/${c.lesson.slug}/read`} className="inline-flex min-h-11 items-center font-semibold underline">
                  {c.lesson.title}
                </Link>
                {c.why && <span className="block">{WHY[c.why]}</span>}
              </p>
              <QuestionForm
                question={c.question}
                submit={async (answer, tries, record) => {
                  if (c.why === "stretch") return answerStretch(c.question.slug, answer);
                  const r = await answerPractice(c.question.slug, answer, tries, record);
                  if (r.status === "ok") setCount((n) => ({ answered: n.answered + 1, right: n.right + ((r.feedback.score ?? 0) >= PASS ? 1 : 0) }));
                  return r;
                }}
                onNext={() => {
                  if (i + 1 === cards.length) {
                    wanted.current = i + 1;
                    more();
                  }
                  go(i + 1);
                }}
                nextLabel={() => "Next"}
              />
            </article>
          ))}
          {tail !== "idle" && (
            <article tabIndex={-1} aria-label="More questions" className={`${SCREEN} items-start justify-center gap-4`}>
              {tail === "loading" ? (
                <p>Loading more questions…</p>
              ) : (
                <>
                  <p role="alert" className="flex items-start gap-2">
                    <WarningIcon size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                    Couldn&apos;t load more questions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      wanted.current = cards.length;
                      more();
                    }}
                    className={`${BUTTON} ${PRIMARY}`}
                  >
                    Retry
                  </button>
                </>
              )}
            </article>
          )}
        </div>
      )}
    </div>
  );
}
