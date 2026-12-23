import type { Exercise, Stage } from "@/lib/content/schema";
import { isTask } from "@/lib/content/task";

export type Item = { id: string; conceptId: string; stage: Stage; format: Exercise["format"]; difficulty: number };
/** score null: saved but not graded (AI unavailable), so it is no evidence either way */
export type Answer = { itemId: string; score: number | null };
export type Mode = "recall" | "review";
export type EngineInput = {
  mode: Mode;
  targets: string[]; // concept ids, in teaching order
  bank: Item[];
  answers: Answer[]; // this session's, oldest first
  prior: Record<string, number>; // mastery at the start of the session; absent = never studied
  prereqs: Record<string, string[]>; // concept id -> direct prerequisites
  lastSeen: Record<string, number>; // item id -> time of the latest answer before this session
};
export type Reason = "recall" | "apply" | "another" | "confirm" | "prerequisite" | "connect";
export type Next = { item: Item; reason: Reason };
/** secure: shown in this session. gap: missed. unknown: nothing graded yet. */
export type Status = "secure" | "gap" | "unknown";
export type Outcome = { concepts: Record<string, Status>; connected: boolean | null };

export const PASS = 0.7;
const STRONG = 0.75; // prior mastery that skips plain recall
const WEAK = 0.5; // a prerequisite below this is checked when its concept fails
const MAX = 8;
const PER_CONCEPT = 4;

type Seen = { item: Item; score: number | null };
const passed = (s: Seen) => s.score !== null && s.score >= PASS;
const missed = (s: Seen) => s.score !== null && s.score < PASS;

function history(i: EngineInput): Seen[] {
  const byId = new Map(i.bank.map((x) => [x.id, x]));
  return i.answers.flatMap((a) => (byId.has(a.itemId) ? [{ item: byId.get(a.itemId)!, score: a.score }] : []));
}

/** What a concept needs next, or null when there is enough evidence. */
function want(i: EngineInput, concept: string, seen: Seen[]): { stage: Stage; reason: Reason; hard: boolean } | null {
  const own = seen.filter((s) => s.item.conceptId === concept && s.item.stage !== "connect");
  const graded = own.filter((s) => s.score !== null);
  const strong = (i.prior[concept] ?? 0) >= STRONG;
  if (!graded.length) {
    if (own.length >= 2) return null; // grading is down: don't pile up unmarked answers
    const stage = strong || i.mode === "review" ? "apply" : "recall";
    return { stage, reason: stage, hard: strong };
  }
  if (own.length >= PER_CONCEPT) return null;
  const last = graded.at(-1)!;
  const misses = graded.filter(missed).length;
  if (i.mode === "review") return missed(last) && misses < 2 ? { stage: last.item.stage, reason: "another", hard: false } : null;
  if (misses >= 2) return null;
  // same stage, different question: was it the idea, or just that question?
  if (missed(last)) return { stage: last.item.stage, reason: "another", hard: false };
  if (last.item.stage === "recall") return { stage: "apply", reason: "apply", hard: misses === 0 && last.score! >= 0.9 };
  // a pass after a miss at the same stage is mixed evidence: ask once more
  const applied = graded.filter((s) => s.item.stage === "apply");
  if (applied.some(missed) && applied.filter(passed).length < 2) return { stage: "apply", reason: "confirm", hard: false };
  return null;
}

export function nextItem(i: EngineInput): Next | null {
  const seen = history(i);
  if (seen.length >= Math.max(MAX, i.mode === "review" ? i.targets.length * 2 : 0)) return null;
  const used = new Set(seen.map((s) => s.item.id));
  // a pending answer means the AI grader is unavailable: prefer questions graded by rule
  const aiDown = seen.some((s) => s.score === null);

  const asked = (format: string) => seen.filter((s) => s.item.format === format).length;
  const pick = (concept: string, stage: Stage, hard: boolean): Item | undefined =>
    i.bank
      .filter((x) => x.conceptId === concept && x.stage === stage && !used.has(x.id))
      .sort(
        (a, b) =>
          (aiDown ? Number(a.format === "text") - Number(b.format === "text") : 0) ||
          (i.lastSeen[a.id] ?? 0) - (i.lastSeen[b.id] ?? 0) || // never seen first, then longest ago
          (hard ? b.difficulty - a.difficulty : a.difficulty - b.difficulty) ||
          Number(a.format === "text") - Number(b.format === "text") || // graded by rule beats graded by AI
          asked(a.format) - asked(b.format) || // keep changing what the learner has to do
          Number(isTask(b.format)) - Number(isTask(a.format)) ||
          (a.id < b.id ? -1 : 1),
      )[0];

  // fewest answers first, so concepts interleave
  const count = (c: string) => seen.filter((s) => s.item.conceptId === c).length;
  const order = i.targets.map((c, k) => ({ c, k })).sort((a, b) => count(a.c) - count(b.c) || a.k - b.k);
  for (const { c } of order) {
    const w = want(i, c, seen);
    if (!w) continue;
    const item = pick(c, w.stage, w.hard) ?? (count(c) === 0 ? pick(c, w.stage === "apply" ? "recall" : "apply", false) : undefined);
    if (item) return { item, reason: w.reason };
  }
  if (i.mode === "review") return null;

  // a failed concept may rest on a shaky earlier one: check that once
  const status = outcome(i).concepts;
  for (const c of i.targets) {
    if (status[c] !== "gap") continue;
    for (const p of i.prereqs[c] ?? []) {
      if (i.targets.includes(p) || count(p) > 0 || (i.prior[p] ?? 0) >= WEAK) continue;
      const item = pick(p, "recall", false) ?? pick(p, "apply", false);
      if (item) return { item, reason: "prerequisite" };
    }
  }

  // joining ideas only makes sense once every idea has held up on its own
  if (i.targets.every((c) => status[c] === "secure") && !seen.some((s) => s.item.stage === "connect")) {
    for (const c of [...i.targets].reverse()) {
      const item = pick(c, "connect", true);
      if (item) return { item, reason: "connect" };
    }
  }
  return null;
}

export function outcome(i: EngineInput): Outcome {
  const seen = history(i);
  const concepts: Record<string, Status> = {};
  const checked = seen.filter((s) => s.item.stage !== "connect");
  for (const c of new Set([...i.targets, ...checked.map((s) => s.item.conceptId)])) {
    const graded = checked.filter((s) => s.item.conceptId === c && s.score !== null);
    const misses = graded.filter(missed).length;
    concepts[c] = !graded.length ? "unknown" : passed(graded.at(-1)!) && misses < 2 ? "secure" : "gap";
  }
  const connect = seen.find((s) => s.item.stage === "connect" && s.score !== null);
  return { concepts, connected: connect ? passed(connect) : null };
}

/** The gaps the next lesson builds on, directly or through other concepts. Empty: nothing holds the learner back. */
export function blocking(gaps: string[], nextConcepts: string[], prereqs: Record<string, string[]>): string[] {
  const needs = new Set<string>();
  const walk = (c: string) => {
    if (needs.has(c)) return;
    needs.add(c);
    (prereqs[c] ?? []).forEach(walk);
  };
  nextConcepts.forEach(walk);
  return gaps.filter((g) => needs.has(g));
}

/** Recognising a definition proves less than using it, so easier stages can lift mastery only so far. A miss counts in full. */
export function evidence(score: number, stage: Stage): number {
  return Math.min(score, stage === "recall" ? 0.7 : stage === "apply" ? 0.9 : 1);
}
