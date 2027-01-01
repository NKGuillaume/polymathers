"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SubjectArt, type SubjectSlug } from "@/components/SubjectArt";
import { BUTTON, GHOST, PRIMARY } from "@/components/ui/styles";

type Preview = { title: string; prompt: string; choices: string[]; answer: number; why: string };
const previews: Record<SubjectSlug, Preview> = {
  mathematics: {
    title: "Same direction, different length",
    prompt: "Maya watched 2 comedies for every thriller. Which pair points in the same direction as (2, 1)?",
    choices: ["(3, 2)", "(6, 3)", "(1, 2)"],
    answer: 1,
    why: "Multiply both coordinates by 3. The arrow gets three times longer, but the ratio stays 2 to 1.",
  },
  physics: {
    title: "How far will it travel?",
    prompt: "A ball moves horizontally at 4 metres per second and lands after 3 seconds. Ignore air resistance. How far does it travel horizontally?",
    choices: ["12 metres", "7 metres", "4 metres"],
    answer: 0,
    why: "Gravity changes vertical speed. Horizontal speed stays at 4 metres per second, so in 3 seconds the ball covers 4 × 3 = 12 metres.",
  },
  "computer-science": {
    title: "Cut the search in half",
    prompt: "A sorted list contains 2, 5, 9, 14 and 20. You want 14 and just checked 9. Which numbers still need consideration?",
    choices: ["2 and 5", "9, 14 and 20", "14 and 20"],
    answer: 2,
    why: "14 is greater than 9. Because the list is sorted, you can rule out 9 and everything to its left in one step.",
  },
  "software-engineering": {
    title: "When to reuse an answer",
    prompt: "You can reuse a saved answer for a full day. Which item is least likely to become misleading?",
    choices: ["Seats left for a film tonight", "The film’s original release year", "Current ticket prices"],
    answer: 1,
    why: "A cache speeds up repeated requests. Historical facts rarely change, but saving a seat count for a day could show tickets that are already gone.",
  },
  "artificial-intelligence": {
    title: "Can the model generalise?",
    prompt: "An AI learned from 1,000 labelled photos. Which test best shows how well it handles new photos?",
    choices: ["Use representative photos it has never seen", "Repeat the original 1,000 photos", "Use only photos it got right"],
    answer: 0,
    why: "An unseen test set checks whether the model learned patterns that carry over to new examples. Training accuracy alone can hide memorisation.",
  },
  philosophy: {
    title: "Right by accident",
    prompt: "A stopped clock reads two. You glance at it exactly at two and believe it. What would most strengthen your reason for that belief?",
    choices: ["Looking at the same clock again", "Feeling more certain", "Checking an independently synchronised watch"],
    answer: 2,
    why: "A second reliable source provides independent evidence. The stopped clock gave you a true belief by luck.",
  },
};

export function LessonPreview({ subject, name }: { subject: SubjectSlug; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const lesson = previews[subject];
  const titleId = `preview-${subject}`;
  return (
    <>
      <button type="button" aria-haspopup="dialog" className={`${BUTTON} ${GHOST} mt-4`} onClick={() => {
        setPicked(null);
        dialog.current?.showModal();
        if (dialog.current) dialog.current.scrollTop = 0;
      }}>Preview a lesson <span aria-hidden="true">→</span></button>
      <dialog ref={dialog} aria-labelledby={titleId} className="m-auto max-h-[90dvh] w-[min(92vw,32rem)] overflow-y-auto overscroll-contain rounded-[20px] bg-surface px-5 pb-5 text-text backdrop:bg-black/55">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-surface py-2 text-small font-semibold">
          <span>{name}</span>
          <button type="button" className="min-h-11 px-2 underline" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className="hidden sm:block"><SubjectArt subject={subject} /></div>
        <h3 className="mt-3 text-heading" id={titleId}>{lesson.title}</h3>
        <p className="my-4">{lesson.prompt}</p>
        <div className="grid gap-2">
          {lesson.choices.map((choice, index) => (
            <button key={choice} type="button" aria-pressed={picked === index} className={`${BUTTON} ${GHOST} justify-start py-2 text-left aria-pressed:border-text aria-pressed:bg-surface-2`} onClick={() => {
              setPicked(index);
              requestAnimationFrame(() => dialog.current?.querySelector('[role="status"]')?.scrollIntoView({ block: "nearest" }));
            }}>{choice}</button>
          ))}
        </div>
        <div role="status" aria-live="polite">
          {picked !== null && (
            <div className="mt-4 rounded-ui bg-surface-2 p-4">
              <p className="font-bold">{picked === lesson.answer ? "Correct" : "Not quite"}</p>
              <p className="mt-1">{lesson.why}</p>
              {picked === lesson.answer && <Link className={`${BUTTON} ${PRIMARY} mt-4`} href="/sign-up">Create a free account</Link>}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
