import type { Exercise, Stage } from "@/lib/content/schema";
import { isTask } from "@/lib/content/task";
import { LADDER, rung } from "./level";

export type Item = { id: string; conceptId: string; stage: Stage; format: Exercise["format"]; difficulty: number; setting?: string | null };
export type Answer = { itemId: string; score: number | null };
export type Mode = "recall" | "review";
export type EngineInput = {
  mode: Mode;
  targets: string[];
  bank: Item[];
  answers: Answer[];
  prior: Record<string, number>;
  start: Record<string, number>;
  weak: Record<string, string>;
  prereqs: Record<string, string[]>;
  links: Record<string, string[]>;
  lastSeen: Record<string, number>;
};
export type Reason = "recall" | "apply" | "another" | "confirm" | "prerequisite" | "connect" | "linked";
export type Next = { item: Item; reason: Reason };
export type Status = "secure" | "gap" | "unknown";
export type Outcome = { concepts: Record<string, Status>; connected: boolean | null };

export const PASS = 0.7;
const WEAK = 0.5;
const MAX_QUESTIONS = 8;
const PER_CONCEPT = 4;
const MAX_LINKED_QUESTIONS = 3;
const QUESTIONS_PER_REVIEW_IDEA = 2;
const HARD_RUNG = rung("distinguish");

type Seen = { item: Item; score: number | null };
const passed = (s: Seen) => s.score !== null && s.score >= PASS;
const missed = (s: Seen) => s.score !== null && s.score < PASS;

const counts = (i: EngineInput, s: Seen) => i.mode === "review" || s.item.stage !== "connect";

function history(i: EngineInput): Seen[] {
  const byId = new Map(i.bank.map((x) => [x.id, x]));
  return i.answers.flatMap((a) => (byId.has(a.itemId) ? [{ item: byId.get(a.itemId)!, score: a.score }] : []));
}

function want(i: EngineInput, concept: string, seen: Seen[]): { stage: Stage; reason: Reason; hard: boolean } | null {
  const own = seen.filter((s) => s.item.conceptId === concept && counts(i, s));
  const graded = own.filter((s) => s.score !== null);
  if (!graded.length) {
    if (own.length >= 2) return null;
    const from = i.start[concept] ?? (i.mode === "review" ? 2 : 1);
    const stage = LADDER[Math.min(from, i.mode === "review" ? 5 : 4) - 1];
    return { stage, reason: stage === "recall" || stage === "connect" ? stage : "apply", hard: from > 2 };
  }
  if (own.length >= PER_CONCEPT) return null;
  const last = graded.at(-1)!;
  const misses = graded.filter(missed).length;
  if (i.mode === "review") return missed(last) && misses < 2 ? { stage: last.item.stage, reason: "another", hard: false } : null;
  if (misses >= 2) return null;
  if (missed(last)) return { stage: last.item.stage, reason: "another", hard: false };
  if (last.item.stage === "recall") return { stage: "apply", reason: "apply", hard: misses === 0 && last.score! >= 0.9 };
  const applied = graded.filter((s) => s.item.stage !== "recall");
  if (applied.some(missed) && applied.filter(passed).length < 2) return { stage: last.item.stage, reason: "confirm", hard: false };
  return null;
}

export function nextItem(i: EngineInput): Next | null {
  const seen = history(i);
  if (seen.length >= Math.max(MAX_QUESTIONS, i.mode === "review" ? i.targets.length * QUESTIONS_PER_REVIEW_IDEA + MAX_LINKED_QUESTIONS : 0)) return null;
  const used = new Set(seen.map((s) => s.item.id));
  const aiDown = seen.some((s) => s.score === null);

  const asked = (format: string) => seen.filter((s) => s.item.format === format).length;
  const pick = (concept: string, stage: Stage, hard: boolean): Item | undefined => {
    const setting = seen.findLast((s) => s.item.conceptId === concept && s.item.setting && missed(s))?.item.setting ?? i.weak[concept];
    return i.bank
      .filter((x) => x.conceptId === concept && x.stage === stage && !used.has(x.id))
      .sort(
        (a, b) =>
          (aiDown ? Number(a.format === "text") - Number(b.format === "text") : 0) ||
          (setting ? Number(b.setting === setting) - Number(a.setting === setting) : 0) ||
          (i.lastSeen[a.id] ?? 0) - (i.lastSeen[b.id] ?? 0) ||
          (hard ? b.difficulty - a.difficulty : a.difficulty - b.difficulty) ||
          Number(a.format === "text") - Number(b.format === "text") ||
          asked(a.format) - asked(b.format) ||
          Number(isTask(b.format)) - Number(isTask(a.format)) ||
          (a.id < b.id ? -1 : 1),
      )[0];
  };

  const pickNear = (concept: string, stage: Stage, hard: boolean, first: boolean): Item | undefined => {
    const at = rung(stage);
    const lower = LADDER.slice(first ? 0 : 1, at - 1).reverse();
    const higher = first || at > 1 ? LADDER.slice(at, i.mode === "review" && first ? 5 : 4) : [];
    return [stage, ...lower, ...higher].map((s) => pick(concept, s, hard)).find(Boolean);
  };

  const lastSeenAt = (item: Item) => i.lastSeen[item.id] ?? 0;
  const pickNew = (concept: string, fromRung: number) =>
    LADDER.slice(fromRung - 1).flatMap((stage) => pick(concept, stage, true) ?? []).find((item) => !lastSeenAt(item));
  const isLearnedLink = (concept: string) => !i.targets.includes(concept) && (i.start[concept] ?? 0) >= HARD_RUNG;
  const pickLinked = (concept: string): Item | undefined => {
    const learnedLinks = (i.links[concept] ?? []).filter(isLearnedLink);
    const linkedAsked = seen.filter((answer) => isLearnedLink(answer.item.conceptId));
    if (linkedAsked.length >= MAX_LINKED_QUESTIONS || linkedAsked.some((answer) => learnedLinks.includes(answer.item.conceptId))) return undefined;
    return learnedLinks.flatMap((linkedConcept) => pickNew(linkedConcept, HARD_RUNG) ?? [])[0];
  };
  const pickReview = (concept: string, stage: Stage): Next | undefined => {
    const sameStage = stage === "connect" ? undefined : pick(concept, stage, true);
    const harder = sameStage ?? pickNew(concept, rung(stage));
    const linked = harder ? undefined : pickLinked(concept);
    if (linked) return { item: linked, reason: "linked" };
    const seenLongestAgo = LADDER.slice(1).reverse().flatMap((anyStage) => pick(concept, anyStage, true) ?? []).sort((a, b) => lastSeenAt(a) - lastSeenAt(b))[0];
    const item = harder ?? seenLongestAgo;
    return item && { item, reason: item.stage === "connect" ? "connect" : "apply" };
  };

  const count = (c: string) => seen.filter((s) => s.item.conceptId === c).length;
  const order = i.targets.map((c, k) => ({ c, k })).sort((a, b) => count(a.c) - count(b.c) || a.k - b.k);
  for (const { c } of order) {
    const w = want(i, c, seen);
    if (!w) continue;
    const first = count(c) === 0;
    const climbed = first && i.mode === "review" && rung(w.stage) >= HARD_RUNG ? pickReview(c, w.stage) : undefined;
    if (climbed) return climbed;
    const near = first || w.reason === "another" || w.reason === "confirm";
    const item = near ? pickNear(c, w.stage, w.hard, first) : pick(c, w.stage, w.hard);
    if (item) return { item, reason: w.reason };
  }
  if (i.mode === "review") return null;

  const status = outcome(i).concepts;
  for (const c of i.targets) {
    if (status[c] !== "gap") continue;
    for (const p of i.prereqs[c] ?? []) {
      if (i.targets.includes(p) || count(p) > 0 || (i.prior[p] ?? 0) >= WEAK) continue;
      const item = pick(p, "recall", false) ?? pick(p, "apply", false);
      if (item) return { item, reason: "prerequisite" };
    }
  }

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
  const checked = seen.filter((s) => counts(i, s));
  for (const c of new Set([...i.targets, ...checked.map((s) => s.item.conceptId)])) {
    const graded = checked.filter((s) => s.item.conceptId === c && s.score !== null);
    const misses = graded.filter(missed).length;
    concepts[c] = !graded.length ? "unknown" : passed(graded.at(-1)!) && misses < 2 ? "secure" : "gap";
  }
  const connect = i.mode === "recall" && seen.find((s) => s.item.stage === "connect" && s.score !== null);
  return { concepts, connected: connect ? passed(connect) : null };
}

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

export function evidence(score: number, stage: Stage): number {
  return Math.min(score, stage === "recall" ? 0.7 : stage === "apply" ? 0.9 : stage === "distinguish" ? 0.95 : 1);
}
