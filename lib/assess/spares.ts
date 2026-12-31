import type { Stage } from "@/lib/content/schema";
import type { TaskData } from "@/lib/content/task";
import { PASS } from "./engine";

const LENT_STAGES: (Stage | null)[] = ["recall", "apply"];
const KEPT_FOR_CHECKPOINT = 1;

export type Lendable = { kind: string; stage: Stage | null; format: string; options: unknown };
export type LessonQuestion = Lendable & { slug: string; concept: string; difficulty: number };

export const isLendable = (q: Lendable) =>
  q.kind === "end_check" && LENT_STAGES.includes(q.stage) && q.format !== "text" && !(q.options as Partial<TaskData> | null)?.typed;

export function sparesFor<T extends LessonQuestion>(task: T, questions: T[], lastSeen: Record<string, number>): T[] {
  const sameIdea = questions.filter((q) => q.concept === task.concept && q.slug !== task.slug);
  const easiestFirst = sameIdea.filter(isLendable).toSorted((a, b) => a.difficulty - b.difficulty || (a.slug < b.slug ? -1 : 1));
  const lent = LENT_STAGES.flatMap((stage) => {
    const inCheckpoint = sameIdea.filter((q) => q.kind === "end_check" && q.stage === stage).length;
    return easiestFirst.filter((q) => q.stage === stage).slice(0, Math.max(0, inCheckpoint - KEPT_FOR_CHECKPOINT));
  });
  const seenAt = (q: T) => lastSeen[q.slug] ?? 0;
  const spares = [...lent.toSorted((a, b) => seenAt(a) - seenAt(b)), ...sameIdea.filter((q) => q.kind === "check")];
  return spares.length ? spares : easiestFirst.slice(0, 1);
}

export type LessonAnswer = { slug: string; concept: string | null; score: number | null };

export function owedTasks(tasks: { slug: string; concept: string }[], answers: LessonAnswer[]): string[] {
  const conceptOf = new Map(tasks.map((t) => [t.slug, t.concept]));
  const answered = new Set<string>();
  let owed: string[] = [];
  for (const { slug, concept, score } of answers) {
    const right = score === null || score >= PASS;
    const oldestOnIdea = owed.find((o) => conceptOf.get(o) === concept);
    const standsInFor = !conceptOf.has(slug) || (answered.has(slug) && !owed.includes(slug)) ? oldestOnIdea : undefined;
    const settles = standsInFor ?? slug;
    if (right) owed = owed.filter((o) => o !== settles);
    else if (conceptOf.has(settles) && !owed.includes(settles)) owed = [...owed, settles];
    answered.add(slug);
  }
  return owed;
}
