import { useEffect, useRef } from "react";
import type { AnswerRecord } from "@/lib/assess/answer-record";

const SHARE_IN_VIEW = 0.1;

export function useAnswerRecord() {
  const form = useRef<HTMLFormElement>(null);
  const firstSeenAt = useRef<number | null>(null);
  const lastSent = useRef<{ answer: string; record: AnswerRecord } | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.intersectionRatio >= SHARE_IN_VIEW)) return;
        firstSeenAt.current = performance.now();
        observer.disconnect();
      },
      { threshold: SHARE_IN_VIEW },
    );
    observer.observe(form.current!);
    return () => observer.disconnect();
  }, []);

  const recordFor = (answer: string): AnswerRecord => {
    if (lastSent.current?.answer !== answer)
      lastSent.current = {
        answer,
        record: {
          answerId: "randomUUID" in crypto ? crypto.randomUUID() : null,
          milliseconds: firstSeenAt.current === null ? null : Math.round(performance.now() - firstSeenAt.current),
        },
      };
    return lastSent.current.record;
  };
  return { form, recordFor };
}
