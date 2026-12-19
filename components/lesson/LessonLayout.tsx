"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretUpIcon } from "@phosphor-icons/react/dist/ssr/CaretUp";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { SectionNav, type SectionMeta } from "./SectionNav";
import { TutorPanel, useTutor, type TutorStart } from "./TutorPanel";

// 5x7 cell glyphs (DESIGN.md "Cell numerals"): 7 rows, top to bottom
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ".": ["0", "0", "0", "0", "0", "0", "1"],
};

function CellNumeral({ n }: { n: string }) {
  let k = 0; // lit cells assemble column by column, left to right, 12ms apart
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 gap-[calc(var(--cell)*0.8)] [--cell:3px] md:[--cell:6px]">
      {[...n].map((ch, g) => {
        const rows = GLYPHS[ch];
        if (!rows) return null;
        const cells = [];
        for (let c = 0; c < rows[0].length; c++)
          for (let r = 0; r < 7; r++) {
            const lit = rows[r][c] === "1";
            cells.push(
              <i
                key={`${c}-${r}`}
                className={lit ? "animate-cell bg-text" : "shadow-[inset_0_0_0_1px_var(--grid-major)]"}
                style={lit ? { animationDelay: `${k++ * 12}ms` } : undefined}
              />,
            );
          }
        return (
          <span key={g} className="grid auto-cols-(--cell) grid-flow-col grid-rows-[repeat(7,var(--cell))] gap-0.5">
            {cells}
          </span>
        );
      })}
    </span>
  );
}

// the visible ask box: each layout (panel, side sheet, bottom sheet) has its own
const focusAsk = () =>
  requestAnimationFrame(() => [...document.querySelectorAll<HTMLElement>("[data-tutor-ask]")].find((el) => el.getClientRects().length)?.focus());

const DIALOG = "bg-surface text-text backdrop:bg-[rgb(0_0_0/0.45)] shadow-[0_12px_28px_-12px_rgba(0,0,0,.5)]";

export function LessonLayout({
  slug,
  title,
  number,
  meta,
  backHref,
  backLabel,
  objectives,
  sections,
  reachedKey,
  tutor,
  children,
}: {
  slug: string;
  title: string;
  number: string;
  meta: string;
  backHref: string;
  backLabel: string;
  objectives: string[];
  sections: SectionMeta[];
  reachedKey: string | null;
  tutor: TutorStart;
  children: React.ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const [reached, setReached] = useState(() => (reachedKey ? sections.findIndex((s) => s.key === reachedKey) : -1));
  const [askKey, setAskKey] = useState<string | null>(null);
  const sent = useRef(reached); // highest index already sent: calls only ever go forward, at most one per section
  const navDialog = useRef<HTMLDialogElement>(null);
  const tutorDialog = useRef<HTMLDialogElement>(null);
  const tutorAside = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const [sheet, setSheet] = useState<"peek" | "half" | "full">("peek");
  const [selection, setSelection] = useState<{ text: string; key: string } | null>(null);
  const t = useTutor(slug, tutor);

  // phone: an answer box getting focus drops the sheet to peek, and the box is scrolled clear of it
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      const box = e.target;
      if (!(box instanceof HTMLTextAreaElement) || !box.closest("#read") || !window.matchMedia("(width < 48rem)").matches) return;
      setSheet("peek");
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const top = sheetRef.current?.getBoundingClientRect().top ?? window.innerHeight;
          const over = box.getBoundingClientRect().bottom - top + 16;
          if (over > 0) window.scrollBy(0, over);
        }),
      );
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);

  // text selected in the reading offers "Ask about selection"
  useEffect(() => {
    const onSelect = () => {
      const s = getSelection();
      const text = s && !s.isCollapsed ? s.toString().trim() : "";
      const node = s?.anchorNode;
      const el = node instanceof Element ? node : node?.parentElement;
      const sec = el?.closest<HTMLElement>("#read [data-section]");
      setSelection(text && sec ? { text: text.slice(0, 1000), key: sec.dataset.section! } : null);
    };
    document.addEventListener("selectionchange", onSelect);
    return () => document.removeEventListener("selectionchange", onSelect);
  }, []);

  // the current section is the last one whose top has passed 40% of the viewport (or the last one once the page end is in view)
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(`s-${s.key}`));
    let frame = 0;
    const measure = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let i = 0;
      els.forEach((el, j) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) i = j;
      });
      if (atBottom) i = els.length - 1; // the end is on screen, including a lesson short enough to fit
      setCurrent(i);
      setReached((r) => Math.max(r, i));
      if (i > sent.current) {
        sent.current = i;
        markSection(slug, sections[i].key).catch(() => {
          /* progress is best effort; the next section retries */
        });
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [slug, sections]);

  const goTo = (key: string) => {
    navDialog.current?.close();
    const h = document.getElementById(`h-${key}`);
    document.getElementById(`s-${key}`)?.scrollIntoView();
    h?.focus({ preventScroll: true });
    history.replaceState(null, "", `#s-${key}`);
  };

  const openTutor = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) tutorAside.current?.focus();
    else if (window.matchMedia("(min-width: 768px)").matches) tutorDialog.current?.showModal();
    else {
      setSheet((s) => (s === "peek" ? "half" : s));
      sheetRef.current?.focus();
    }
  };

  const askSelection = () => {
    if (!selection) return;
    setAskKey(selection.key);
    t.setQuote(selection.text);
    openTutor();
    focusAsk();
  };

  // Ask buttons are server-rendered inside the reading; one delegated listener handles them
  const onReadingClick = (e: React.MouseEvent) => {
    const btn = (e.target as Element).closest<HTMLElement>("[data-ask]");
    if (!btn) return;
    setAskKey(btn.dataset.ask!);
    openTutor();
  };

  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  const progress = `Section ${current + 1} of ${sections.length}`;
  const tutorSection = sections.find((s) => s.key === askKey) ?? sections[current];
  const nav = <SectionNav sections={sections} current={current} reached={reached} objectives={objectives} onNavigate={goTo} />;
  const close = (d: React.RefObject<HTMLDialogElement | null>) => (
    <button type="button" aria-label="Close" onClick={() => d.current?.close()} className={`${BUTTON} ${GHOST} float-right ml-2 px-3`}>
      <XIcon size={20} aria-hidden="true" />
    </button>
  );

  return (
    <div className="min-h-dvh">
      <a
        href="#read"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-20 focus:rounded-ui focus:border-[1.5px] focus:border-accent-edge focus:bg-accent focus:px-3 focus:py-2 focus:text-label focus:font-semibold focus:text-on-accent"
      >
        Skip to lesson
      </a>
      {/* phone top bar: back and "Section n of N", which opens the list */}
      <div className="sticky top-0 z-10 grid grid-cols-[44px_1fr_44px] items-center gap-3 border-b border-line bg-ground px-3 py-2 md:hidden">
        <Link href={backHref} aria-label={`Back to ${backLabel}`} className="grid size-11 place-items-center rounded-ui hover:bg-surface-2">
          <CaretLeftIcon size={20} aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={() => navDialog.current?.showModal()}
          className={`${BUTTON} ${GHOST} justify-self-center bg-ground tabular-nums`}
        >
          {progress}
          <CaretDownIcon size={16} aria-hidden="true" />
        </button>
      </div>

      {t.gate === "global_cap" && (
        <p className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2 text-small font-semibold md:px-6">
          <WarningIcon size={20} aria-hidden="true" className="shrink-0" />
          AI features are paused until tomorrow
        </p>
      )}
      <header className="construction-grid flex items-center gap-3 border-b border-line px-4 py-4 md:gap-6 md:px-6">
        <Link
          href={backHref}
          className="hidden min-h-11 items-center gap-1 rounded-ui bg-ground pr-3 pl-2 text-small font-semibold hover:bg-surface-2 md:inline-flex"
        >
          <CaretLeftIcon size={20} aria-hidden="true" />
          {backLabel}
        </Link>
        <CellNumeral n={number} />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
          <h1 id="lesson-title" className="bg-ground px-0.5 text-lesson-title-sm md:text-lesson-title">
            <span className="sr-only">{number} </span>
            {title}
          </h1>
          <p className="hidden bg-ground px-0.5 text-small text-text-2 md:block">{meta}</p>
        </div>
        <div className="hidden flex-col items-end gap-1.5 md:flex">
          <div role="img" aria-label={progress} className="flex gap-1">
            {sections.map((s, i) => (
              <span
                key={s.key}
                className={`size-7 border-[1.5px] ${i === current ? "border-accent-edge bg-accent" : i <= reached ? "border-text bg-text" : "border-field"}`}
              />
            ))}
          </div>
          <span className="bg-ground px-0.5 text-label text-text-2 tabular-nums">{progress}</span>
        </div>
        {/* a wrapper hides these on phones: BUTTON's inline-flex would beat a plain "hidden" */}
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => navDialog.current?.showModal()} className={`${BUTTON} ${GHOST} bg-ground xl:hidden`}>
            <ListIcon size={20} aria-hidden="true" />
            Sections
          </button>
          <button type="button" onClick={() => openTutor()} className={`${BUTTON} ${GHOST} bg-ground lg:hidden`}>
            <ChatCircleTextIcon size={20} aria-hidden="true" />
            Tutor
          </button>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[240px_minmax(0,1fr)_380px]">
        <div className="sticky top-0 hidden max-h-dvh overflow-y-auto px-3 py-6 xl:block">{nav}</div>
        <div className="min-w-0 bg-surface px-4 pt-6 pb-24 md:px-8 md:py-8" onClick={onReadingClick}>
          <article id="read" tabIndex={-1} aria-labelledby="lesson-title" className="max-w-(--measure)">
            {children}
          </article>
        </div>
        <aside
          ref={tutorAside}
          tabIndex={-1}
          aria-label="Tutor"
          className="sticky top-0 hidden h-dvh flex-col border-l border-line px-6 py-6 outline-none lg:flex"
        >
          <TutorPanel t={t} section={tutorSection} />
        </aside>
      </div>

      {selection && t.gate === null && (
        <button
          type="button"
          onPointerDown={(e) => e.preventDefault()} // keep the selection while the press lands
          onClick={askSelection}
          className={`${BUTTON} fixed bottom-28 left-1/2 z-20 -translate-x-1/2 border-text bg-text text-ground shadow-[0_12px_28px_-12px_rgba(0,0,0,.5)] md:bottom-6`}
        >
          <ChatCircleTextIcon size={20} aria-hidden="true" />
          Ask about selection
        </button>
      )}

      {/* phone: the tutor as a bottom sheet (peek, half, full); not modal, so the answer boxes stay usable */}
      <section
        ref={sheetRef}
        tabIndex={-1}
        aria-label="Tutor"
        data-state={sheet}
        onKeyDown={(e) => {
          if (e.key !== "Escape" || sheet === "peek") return;
          setSheet("peek");
          sheetRef.current?.focus();
        }}
        className="fixed inset-x-0 bottom-0 z-10 flex flex-col rounded-t-ui border-t-[1.5px] border-field bg-ground px-4 pt-2 pb-4 shadow-[0_-10px_24px_-14px_rgba(0,0,0,.5)] outline-none data-[state=full]:h-[90dvh] data-[state=half]:h-[60dvh] md:hidden"
      >
        <span aria-hidden="true" className="mx-auto mb-2 block h-1 w-10 rounded-ui bg-field" />
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-extrabold">Tutor</p>
            {sheet === "peek" && tutorSection && (
              <p className="truncate text-small text-text-2">
                Ask about {tutorSection.locator}, {tutorSection.title}
              </p>
            )}
          </div>
          {sheet === "peek" ? (
            <button
              type="button"
              onClick={() => {
                setSheet("half");
                focusAsk(); // the button goes away as the sheet opens: focus lands in the ask box
              }}
              className={`${BUTTON} ${GHOST}`}
            >
              Ask
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={sheet === "half" ? "Expand tutor" : "Shrink tutor"}
                onClick={() => setSheet(sheet === "half" ? "full" : "half")}
                className={`${BUTTON} ${GHOST} px-3`}
              >
                {sheet === "half" ? <CaretUpIcon size={20} aria-hidden="true" /> : <CaretDownIcon size={20} aria-hidden="true" />}
              </button>
              <button type="button" aria-label="Close tutor" onClick={() => setSheet("peek")} className={`${BUTTON} ${GHOST} px-3`}>
                <XIcon size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        {sheet !== "peek" && (
          <div className="mt-3 min-h-0 flex-1">
            <TutorPanel t={t} section={tutorSection} heading={false} />
          </div>
        )}
      </section>

      <dialog
        ref={navDialog}
        onClick={closeOnBackdrop}
        aria-label="Lesson sections"
        className={`${DIALOG} fixed inset-x-2 top-14 m-0 max-h-[70dvh] w-auto max-w-none overflow-y-auto rounded-ui border-[1.5px] border-field p-3 md:inset-y-0 md:right-auto md:left-0 md:h-dvh md:max-h-none md:w-[300px] md:rounded-none md:border-y-0 md:border-l-0`}
      >
        {close(navDialog)}
        {nav}
      </dialog>
      {/* 768 to 1023px: the tutor as a side sheet */}
      <dialog
        ref={tutorDialog}
        onClick={closeOnBackdrop}
        aria-label="Tutor"
        className={`${DIALOG} fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[380px] max-w-none border-l-[1.5px] border-field p-6`}
      >
        <TutorPanel t={t} section={tutorSection} onClose={() => tutorDialog.current?.close()} />
      </dialog>
    </div>
  );
}
