import { unitCheckpoint, checkpointSize } from "@/lib/unit-route";
import type { Exercise, Stage } from "@/lib/content/schema";
import { isTask } from "@/lib/content/task";
import { LADDER, rung } from "./level";

export type Item = { slug?: string; id: string; conceptId: string; stage: Stage; format: Exercise["format"]; difficulty: number; setting?: string | null };
export type Answer = { itemId: string; score: number | null };
export type Mode = "recall" | "review" | "test_out";
export type EngineInput = {
  mode: Mode;
  targets: string[];
  bank: Item[];
  answers: Answer[];
  prior: Record<string, number>;
  start: Record<string, number>;
  weak: Record<string, string>;
  prereqs: Record<string, string[]>;
  lastSeen: Record<string, number>;
};
export type Reason = "recall" | "apply" | "another" | "confirm" | "prerequisite" | "connect";
export type Next = { item: Item; reason: Reason };
export type Status = "secure" | "gap" | "unknown";
export type Outcome = { concepts: Record<string, Status>; connected: boolean | null };

export const PASS = 0.7;
const WEAK = 0.5;
const MAX = 8;
const PER_CONCEPT = 4;
export const asksOncePerIdea = (ideas: number) => ideas >= MAX;
export const TEST_OUT_STAGES: Stage[] = ["distinguish", "transfer"];
export const TEST_OUT_IDEAS = MAX / TEST_OUT_STAGES.length;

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
  if (i.mode === "recall" && i.bank.length === checkpointSize) {
    const lesson = i.bank[0].slug?.split("--")[0];
    if (lesson && unitCheckpoint(lesson)) {
      const ordered = [...i.bank].sort((a, b) => (a.slug ?? "").localeCompare(b.slug ?? ""));
      if (ordered.every((item, index) => item.slug === `${lesson}--field-${String(index + 1).padStart(2, "0")}`)) {
        const item = ordered.find((question) => !i.answers.some((answer) => answer.itemId === question.id));
        return item ? { item, reason: "apply" } : null;
      }
    }
  }
  const seen = history(i);
  if (seen.length >= Math.max(MAX, i.targets.length * (i.mode === "review" ? 2 : 1))) return null;
  const used = new Set(seen.map((s) => s.item.id));
  const aiDown = seen.some((s) => s.score === null);

  const asked = (format: string) => seen.filter((s) => s.item.format === format).length;
  const pick = (concept: string, stage: Stage, hard: boolean): Item | undefined => {
    const setting = seen.findLast((s) => s.item.conceptId === concept && s.item.setting && missed(s))?.item.setting ?? i.weak[concept];
    return i.bank
      .filter((x) => x.conceptId === concept && x.stage === stage && !used.has(x.id) && (i.mode !== "test_out" || x.format !== "text"))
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

  const pickReview = (concept: string, stage: Stage): Item | undefined => {
    const seenAt = (x: Item) => i.lastSeen[x.id] ?? 0;
    const own = pick(concept, stage, true);
    if (own && stage !== "connect") return own;
    const at = (s: Stage) => pick(concept, s, true) ?? [];
    const harder = LADDER.slice(rung(stage) - 1).flatMap(at).find((x) => !seenAt(x));
    return harder ?? LADDER.slice(1).reverse().flatMap(at).sort((a, b) => seenAt(a) - seenAt(b))[0];
  };

  const count = (c: string) => seen.filter((s) => s.item.conceptId === c).length;
  const order = i.targets.map((c, k) => ({ c, k })).sort((a, b) => count(a.c) - count(b.c) || a.k - b.k);
  if (i.mode === "test_out") {
    if (!seen.every(passed)) return null;
    for (const { c } of order) {
      const stage = TEST_OUT_STAGES[count(c)];
      const item = stage && pick(c, stage, true);
      if (item) return { item, reason: "apply" };
    }
    return null;
  }
  for (const { c } of order) {
    const w = want(i, c, seen);
    if (!w) continue;
    const first = count(c) === 0;
    const climbing = first && i.mode === "review" && rung(w.stage) > 2;
    const near = first || w.reason === "another" || w.reason === "confirm";
    const item = (climbing ? pickReview(c, w.stage) : undefined) ?? (near ? pickNear(c, w.stage, w.hard, first) : pick(c, w.stage, w.hard));
    if (item) return { item, reason: climbing ? (item.stage === "connect" ? "connect" : "apply") : w.reason };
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

export function questionsLeft(i: EngineInput): number {
  const answers = [...i.answers];
  for (let left = 0; ; left++) {
    const next = nextItem({ ...i, answers });
    if (!next) return left;
    answers.push({ itemId: next.item.id, score: 1 });
  }
}

export function outcome(i: EngineInput): Outcome {
  const seen = history(i);
  const concepts: Record<string, Status> = {};
  const checked = seen.filter((s) => counts(i, s));
  for (const c of new Set([...i.targets, ...checked.map((s) => s.item.conceptId)])) {
    const graded = checked.filter((s) => s.item.conceptId === c && s.score !== null);
    const misses = graded.filter(missed).length;
    const unproven = i.mode === "test_out" && !misses && graded.length < TEST_OUT_STAGES.length;
    concepts[c] = !graded.length || unproven ? "unknown" : passed(graded.at(-1)!) && misses < 2 ? "secure" : "gap";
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
