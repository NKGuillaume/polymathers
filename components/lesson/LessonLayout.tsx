"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { BUTTON, GHOST } from "@/components/ui/styles";
import { SectionNav, type SectionMeta } from "./SectionNav";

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
  children: React.ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const [reached, setReached] = useState(() => (reachedKey ? sections.findIndex((s) => s.key === reachedKey) : -1));
  const sent = useRef(reached);
  const navDialog = useRef<HTMLDialogElement>(null);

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
      if (atBottom) i = els.length - 1;
      setCurrent(i);
      setReached((r) => Math.max(r, i));
      if (i > sent.current) {
        sent.current = i;
        markSection(slug, sections[i].key).catch(() => {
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

  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  const progress = `Section ${current + 1} of ${sections.length}`;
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
      <div className="sticky top-0 z-10 grid grid-cols-[44px_1fr_44px] items-center gap-3 border-b border-line bg-ground px-3 py-2 md:hidden">
        <Link href={backHref} aria-label={backLabel} className="grid size-11 place-items-center rounded-ui hover:bg-surface-2">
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

      <header className="shell flex items-center gap-4 px-4 py-5 md:gap-6 md:px-6 md:py-7">
        <Link
          href={backHref}
          className="hidden min-h-11 items-center gap-1 rounded-ui pr-3 pl-2 text-small font-semibold hover:bg-surface-2 md:inline-flex"
        >
          <CaretLeftIcon size={20} aria-hidden="true" />
          {backLabel}
        </Link>
        <span aria-hidden="true" className="text-display-sm text-accent tabular-nums md:text-display">
          {number}
        </span>
        <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
          <h1 id="lesson-title" className="text-lesson-title-sm text-balance md:text-lesson-title">
            <span className="sr-only">{number} </span>
            {title}
          </h1>
          <p className="hidden text-small text-text-2 md:block">{meta}</p>
        </div>
        <div className="hidden flex-col items-end gap-1.5 lg:flex">
          <div role="img" aria-label={progress} className="flex gap-1">
            {sections.map((s, i) => (
              <span
                key={s.key}
                className={`h-2.5 w-8 rounded-full ${i === current ? "bg-accent" : i <= reached ? "bg-text" : "shadow-[inset_0_0_0_1.5px_var(--field)]"}`}
              />
            ))}
          </div>
          <span className="text-label text-text-2 tabular-nums">{progress}</span>
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => navDialog.current?.showModal()} className={`${BUTTON} ${GHOST} xl:hidden`}>
            <ListIcon size={20} aria-hidden="true" />
            Sections
          </button>
        </div>
      </header>

      <div className="xl:grid xl:grid-cols-[240px_minmax(0,1fr)]">
        <div className="sticky top-0 hidden max-h-dvh overflow-y-auto px-3 py-6 xl:block">{nav}</div>
        <div className="min-w-0 bg-surface px-4 pt-6 pb-12 md:px-8 md:py-8">
          <article id="read" tabIndex={-1} aria-labelledby="lesson-title" className="mx-auto max-w-(--measure)">
            {children}
          </article>
        </div>
      </div>

      <dialog
        ref={navDialog}
        onClick={closeOnBackdrop}
        aria-label="Lesson sections"
        className={`${DIALOG} fixed inset-x-2 top-14 m-0 max-h-[70dvh] w-auto max-w-none overflow-y-auto rounded-ui border-[1.5px] border-field p-3 md:inset-y-0 md:right-auto md:left-0 md:h-dvh md:max-h-none md:w-[300px] md:rounded-none md:border-y-0 md:border-l-0`}
      >
        {close(navDialog)}
        {nav}
      </dialog>
    </div>
  );
}
