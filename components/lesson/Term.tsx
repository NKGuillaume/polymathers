"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

const GAP = 8;
const EDGE = 12;

export function Term({ name, definition, href, lesson, children }: { name: string; definition: React.ReactNode; href?: string; lesson?: string; children: React.ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const word = useRef<HTMLSpanElement>(null);
  const card = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closing = useRef(false);

  const place = () => {
    const at = word.current!.getClientRects()[0];
    const el = card.current!;
    const below = at.bottom + GAP + el.offsetHeight + EDGE <= window.innerHeight;
    el.style.left = `${Math.max(EDGE, Math.min(at.left, window.innerWidth - el.offsetWidth - EDGE))}px`;
    el.style.top = `${below ? at.bottom : Math.max(EDGE, at.top - GAP - el.offsetHeight)}px`;
  };
  const show = () => {
    clearTimeout(timer.current);
    if (closing.current || card.current!.matches(":popover-open")) return;
    card.current!.showPopover();
    place();
  };
  const hide = () => {
    clearTimeout(timer.current);
    if (card.current?.matches(":popover-open")) card.current.hidePopover();
  };
  const soon = (what: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(what, ms);
  };

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", place, { passive: true, capture: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, { capture: true });
      window.removeEventListener("resize", place);
    };
  }, [open]);

  return (
    <span
      onPointerEnter={(e) => e.pointerType === "mouse" && soon(show, 120)}
      onPointerLeave={(e) => e.pointerType === "mouse" && soon(hide, 200)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hide()}
    >
      <span
        ref={word}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-controls={id}
        aria-describedby={`${id}-says`}
        className="term"
        onClick={show}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && show()}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          show();
        }}
      >
        {children}
      </span>
      <span
        ref={card}
        id={id}
        popover="auto"
        role="group"
        aria-label={name}
        className="term-card"
        onBeforeToggle={(e) => {
          closing.current = e.newState === "closed";
        }}
        onToggle={(e) => {
          closing.current = false;
          setOpen(e.newState === "open");
        }}
      >
        <span className="block font-bold">{name}</span>
        <span id={`${id}-says`} className="mt-1 block text-text-2">
          {definition}
        </span>
        {href ? (
          <Link href={href} className="mt-1 inline-flex min-h-11 items-center text-small font-semibold underline">
            Open the lesson: {lesson}
          </Link>
        ) : (
          <span className="mt-2 block text-small text-text-2">You learn this in this lesson.</span>
        )}
      </span>
    </span>
  );
}
