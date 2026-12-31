import { taskOfCase, type Stage } from "@/lib/content/schema";
import type { TaskData } from "@/lib/content/task";
import { PASS } from "./engine";

const LENT_STAGES: (Stage | null)[] = ["recall", "apply"];
const KEPT_FOR_CHECKPOINT = 1;

export type Lendable = { kind: string; stage: Stage | null; format: string; options: unknown };
export type LessonQuestion = Lendable & { slug: string; concept: string; difficulty: number };

export const isLendable = (q: Lendable) =>
  q.kind === "end_check" && LENT_STAGES.includes(q.stage) && q.format !== "text" && !(q.options as Partial<TaskData> | null)?.typed;

export function sparesFor<T extends LessonQuestion>(task: T, questions: T[], lastSeen: Record<string, number>): T[] {
  const seenAt = (q: T) => lastSeen[q.slug] ?? 0;
  const cases = questions.filter((q) => taskOfCase(q.slug) === task.slug);
  if (cases.length) return cases.toSorted((a, b) => seenAt(a) - seenAt(b));
  const sameIdea = questions.filter((q) => q.concept === task.concept && q.slug !== task.slug);
  const easiestFirst = sameIdea.filter(isLendable).toSorted((a, b) => a.difficulty - b.difficulty || (a.slug < b.slug ? -1 : 1));
  const lent = LENT_STAGES.flatMap((stage) => {
    const inCheckpoint = sameIdea.filter((q) => q.kind === "end_check" && q.stage === stage).length;
    return easiestFirst.filter((q) => q.stage === stage).slice(0, Math.max(0, inCheckpoint - KEPT_FOR_CHECKPOINT));
  });
  return lent.length ? lent.toSorted((a, b) => seenAt(a) - seenAt(b)) : easiestFirst.slice(0, 1);
}

export type LessonAnswer = { slug: string; concept: string | null; score: number | null };

export function owedTasks(tasks: { slug: string; concept: string }[], answers: LessonAnswer[]): string[] {
  const conceptOf = new Map(tasks.map((t) => [t.slug, t.concept]));
  let owed: string[] = [];
  for (const { slug, concept, score } of answers) {
    const task = [slug, taskOfCase(slug)].find((one) => one && conceptOf.has(one)) ?? owed.find((o) => conceptOf.get(o) === concept);
    if (!task) continue;
    const others = owed.filter((o) => o !== task);
    owed = score === null || score >= PASS ? others : [...others, task];
  }
  return owed;
}
