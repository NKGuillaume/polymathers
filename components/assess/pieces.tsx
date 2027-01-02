"use client";

import { useRef, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import type { Solution, TaskFormat } from "@/lib/content/task";

export type Tok = { key: string; label: React.ReactNode };
export type TaskView = { format: TaskFormat; code: boolean; argument?: boolean; typed?: true; isLoose?: true; digits?: boolean[]; use?: number; parts?: { glued: string; lines: React.ReactNode[] }[]; lines?: React.ReactNode[]; bins?: React.ReactNode[]; bank: Tok[] };
export type Slot = string | number | null;
export type Retry = { wrong: number[]; note: React.ReactNode; bank: boolean; sent: string };
export type TaskProps = { view: TaskView; labelledBy: string; solution: Solution | null; skipped: boolean; wrong?: number[]; retry?: Retry | null; onAnswer: (answer: string) => void };

export const TOKEN = "inline-flex min-h-11 max-w-full wrap-anywhere items-center rounded-ui border-[1.5px] px-3 py-2 text-left text-ui font-semibold";
export const LOOSE = `${TOKEN} touch-none cursor-grab border-field bg-surface select-none hover:bg-surface-2 active:cursor-grabbing`;
export const HINT = "mt-6 text-small text-text-2";

export const Mark = ({ right }: { right: boolean }) => (right ? <CheckIcon size={16} weight="bold" aria-label="Right" className="shrink-0 text-good" /> : <XIcon size={16} weight="bold" aria-label="Not right" className="shrink-0 text-wrong" />);

export const Had = ({ children }: { children: React.ReactNode }) => (
  <span className="flex min-w-0 items-center gap-2 text-label font-normal text-text-2">
    <span>{children}</span>
    <Mark right={false} />
  </span>
);

const WOBBLE = 6;
const SHAKY_TAP = 22;
const KEYBOARD_CLICK = 0;
const anywhere = () => true;

export function useDrag(onDrop: (key: string, target: string) => void, locked: boolean, startsHere: (e: React.PointerEvent) => boolean = anywhere) {
  const [drag, setDrag] = useState<{ key: string; x: number; y: number } | null>(null);
  const moved = useRef(false);
  const isHeld = useRef(false);
  const source = (key: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (isHeld.current && !e.isPrimary) return;
      moved.current = false;
      if (locked || e.button !== 0 || !startsHere(e)) return;
      isHeld.current = true;
      const piece = e.currentTarget as HTMLElement;
      const from = { x: e.clientX, y: e.clientY };
      let farthest = 0;
      const move = (m: PointerEvent) => {
        if (m.pointerId !== e.pointerId) return;
        const x = m.clientX - from.x;
        const y = m.clientY - from.y;
        farthest = Math.max(farthest, Math.hypot(x, y));
        if (farthest < WOBBLE) return;
        moved.current = true;
        setDrag({ key, x, y });
      };
      const end = (u: PointerEvent) => {
        if (u.pointerId !== e.pointerId) return;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        isHeld.current = false;
        setDrag(null);
        if (u.type === "pointercancel" || !moved.current) return;
        if (farthest < SHAKY_TAP) return piece.click();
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
      if (!moved.current || e.detail === KEYBOARD_CLICK) return;
      moved.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
    style: drag?.key === key ? ({ transform: `translate(${drag.x}px, ${drag.y}px)`, position: "relative", zIndex: 10, pointerEvents: "none" } as const) : undefined,
  });
  return { source, drag, dragging: drag !== null };
}
