import "server-only";
import { HASH, type Case, type Lesson, type Problem } from "./catalog";
import type { GradeResult, QuestionPublic, SessionKind, SessionView } from "./types";

const LESSONS = new Map<string, Lesson>([[HASH.id, HASH]]);

type Attempt = {
  problemId: string;
  caseId: string;
  correct: boolean;
  counts: boolean;
  elapsedMs: number;
  confidence?: "low" | "medium" | "high";
  at: string;
};

type Session = {
  id: string;
  learnerId: string;
  kind: SessionKind;
  lessonId: string;
  problems: Problem[];
  problemIndex: number;
  usedCases: number[];
  caseIndex: number;
  attempts: Attempt[];
  firstTry: Map<string, boolean>;
  status: "active" | "complete";
  studyDate: string;
};

type ProgressRow = { lessonId: string; days: Map<string, Set<string>> };

const g = globalThis as typeof globalThis & {
  __pmSessions?: Map<string, Session>;
  __pmProgress?: Map<string, ProgressRow[]>;
};

function sessions() {
  g.__pmSessions ??= new Map();
  return g.__pmSessions;
}
function progress() {
  g.__pmProgress ??= new Map();
  return g.__pmProgress;
}

function calendarDay(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y!, m! - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m! - 1 || dt.getUTCDate() !== d) return null;
  return value;
}

function todayISO(override?: string | null): string | { error: string } {
  const real = new Date().toISOString().slice(0, 10);
  if (!override) return real;
  const day = calendarDay(override);
  if (!day) return { error: "invalid study date" };
  return day;
}

function publicQuestion(problem: Problem, caseIndex: number): QuestionPublic {
  const c = problem.cases[caseIndex]!;
  return { id: c.id, problemId: problem.id, caseIndex, type: c.type, prompt: c.prompt, choices: c.choices, blankLabel: c.blankLabel };
}

function view(s: Session): SessionView {
  const lesson = LESSONS.get(s.lessonId)!;
  const problem = s.status === "active" ? s.problems[s.problemIndex] : undefined;
  let firstTryCorrect = 0;
  for (const ok of s.firstTry.values()) if (ok) firstTryCorrect += 1;
  return {
    id: s.id,
    kind: s.kind,
    lessonId: s.lessonId,
    title: lesson.title,
    status: s.status,
    asked: s.attempts.length,
    firstTryCorrect,
    firstTryTotal: s.firstTry.size,
    question: problem ? publicQuestion(problem, s.caseIndex) : null,
  };
}

export function listLessons() {
  return [...LESSONS.values()].map((l) => ({
    id: l.id,
    title: l.title,
    lessonProblems: l.lesson.length,
    reviewProblems: l.review.length,
    checkpointProblems: l.checkpoint.length,
  }));
}

export function startSession(input: {
  learnerId: string;
  kind: SessionKind;
  lessonId: string;
  studyDate?: string | null;
}): SessionView | { error: string } {
  const lesson = LESSONS.get(input.lessonId);
  if (!lesson) return { error: "unknown lesson" };
  const problems = input.kind === "review" ? lesson.review : input.kind === "checkpoint" ? lesson.checkpoint : lesson.lesson;
  if (problems.length === 0) return { error: "nothing in that kind" };
  const day = todayISO(input.studyDate);
  if (typeof day !== "string") return day;
  const session: Session = {
    id: crypto.randomUUID(),
    learnerId: input.learnerId,
    kind: input.kind,
    lessonId: lesson.id,
    problems,
    problemIndex: 0,
    usedCases: [0],
    caseIndex: 0,
    attempts: [],
    firstTry: new Map(),
    status: "active",
    studyDate: day,
  };
  sessions().set(session.id, session);
  return view(session);
}

export function getSession(id: string, learnerId: string): SessionView | { error: string } {
  const s = sessions().get(id);
  if (!s || s.learnerId !== learnerId) return { error: "not found" };
  return view(s);
}

function normalizeFill(raw: string) {
  return raw.trim().replace(/\s+/g, "");
}

function answerShapeError(c: Case, answer: unknown): string | null {
  if (c.type === "pick") {
    if (typeof answer !== "number" || !Number.isInteger(answer)) return "pick answers are a choice index";
    if (!c.choices || answer < 0 || answer >= c.choices.length) return "choice out of range";
    return null;
  }
  if (typeof answer !== "string" || answer.trim() === "") return "fill answers are text";
  return null;
}

function isCorrect(c: Case, answer: unknown): boolean {
  if (c.type === "pick") return typeof answer === "number" && answer === c.accept;
  if (typeof answer !== "string" || !Array.isArray(c.accept)) return false;
  const got = normalizeFill(answer);
  return c.accept.some((a) => normalizeFill(a) === got);
}

function nextCase(problem: Problem, used: number[], just: number): number | null {
  for (let i = 0; i < problem.cases.length; i++) if (!used.includes(i)) return i;
  if (problem.cases.length < 2) return null;
  return (just + 1) % problem.cases.length;
}

export function submitAnswer(input: {
  learnerId: string;
  sessionId: string;
  answer: unknown;
  elapsedMs?: number;
  confidence?: "low" | "medium" | "high";
}): (GradeResult & { session: SessionView }) | { error: string } {
  const s = sessions().get(input.sessionId);
  if (!s || s.learnerId !== input.learnerId) return { error: "not found" };
  if (s.status !== "active") return { error: "session is complete" };
  const problem = s.problems[s.problemIndex];
  if (!problem) return { error: "session is complete" };
  const c = problem.cases[s.caseIndex];
  if (!c) return { error: "no question" };
  const shape = answerShapeError(c, input.answer);
  if (shape) return { error: shape };
  const elapsedMs = Math.max(0, Math.min(60 * 60 * 1000, Math.floor(input.elapsedMs ?? 0)));
  const correct = isCorrect(c, input.answer);
  const counts = !s.firstTry.has(problem.id);
  if (counts) s.firstTry.set(problem.id, correct);
  s.attempts.push({ problemId: problem.id, caseId: c.id, correct, counts, elapsedMs, confidence: input.confidence, at: new Date().toISOString() });
  if (correct && counts) recordMastery(s.learnerId, s.lessonId, problem.id, s.studyDate);
  if (correct) {
    s.problemIndex += 1;
    s.usedCases = [];
    if (s.problemIndex >= s.problems.length) s.status = "complete";
    else {
      s.caseIndex = 0;
      s.usedCases = [0];
    }
  } else {
    const nxt = nextCase(problem, s.usedCases, s.caseIndex);
    if (nxt === null) {
      s.problemIndex += 1;
      s.usedCases = [];
      if (s.problemIndex >= s.problems.length) s.status = "complete";
      else {
        s.caseIndex = 0;
        s.usedCases = [0];
      }
    } else {
      if (!s.usedCases.includes(nxt)) s.usedCases.push(nxt);
      s.caseIndex = nxt;
    }
  }
  return {
    correct,
    counts,
    feedback: correct ? c.feedbackRight : c.feedbackWrong,
    attempt: s.attempts.filter((a) => a.problemId === problem.id).length,
    elapsedMs,
    session: view(s),
  };
}

function recordMastery(learnerId: string, lessonId: string, problemId: string, day: string) {
  const all = progress();
  const rows = all.get(learnerId) ?? [];
  let row = rows.find((r) => r.lessonId === lessonId);
  if (!row) {
    row = { lessonId, days: new Map() };
    rows.push(row);
    all.set(learnerId, rows);
  }
  const set = row.days.get(problemId) ?? new Set<string>();
  set.add(day);
  row.days.set(problemId, set);
}

export function getProgress(learnerId: string) {
  const rows = progress().get(learnerId) ?? [];
  const lessons = [...LESSONS.values()].map((lesson) => {
    const row = rows.find((r) => r.lessonId === lesson.id);
    const problems = lesson.lesson.map((p) => {
      const days = [...(row?.days.get(p.id) ?? [])].sort();
      return { problemId: p.id, firstTryDays: days, mastered: days.length >= 2 };
    });
    const masteredCount = problems.filter((p) => p.mastered).length;
    return {
      lessonId: lesson.id,
      title: lesson.title,
      problems,
      masteredCount,
      problemCount: problems.length,
      level: masteredCount === 0 ? "new" : masteredCount === problems.length ? "mastered" : "practicing",
    };
  });
  const due = lessons.flatMap((l) =>
    l.problems.filter((p) => !p.mastered).map((p) => ({ lessonId: l.lessonId, problemId: p.problemId, firstTryDays: p.firstTryDays.length })),
  );
  return { learnerId, lessons, due };
}

export function catalogProblems(): string[] {
  const problems: string[] = [];
  for (const lesson of LESSONS.values()) {
    const buckets = [["lesson", lesson.lesson], ["review", lesson.review], ["checkpoint", lesson.checkpoint]] as const;
    for (const [name, bucket] of buckets) {
      for (const problem of bucket) {
        if (problem.cases.length === 0) problems.push(`${problem.id} has no cases`);
        if (name === "lesson" && problem.cases.length < 2) problems.push(`${problem.id} needs a second case so a miss is not the same question`);
        const ids = new Set<string>();
        for (const c of problem.cases) {
          if (ids.has(c.id)) problems.push(`duplicate case ${c.id}`);
          ids.add(c.id);
          const shown = JSON.stringify({ prompt: c.prompt, choices: c.choices ?? [] });
          if (c.type === "pick") {
            if (!c.choices || c.choices.length < 2) problems.push(`${c.id} needs choices`);
            if (typeof c.accept !== "number" || !c.choices || c.accept < 0 || c.accept >= c.choices.length) problems.push(`${c.id} accept is outside its choices`);
          } else if (!Array.isArray(c.accept) || c.accept.length === 0) problems.push(`${c.id} has nothing to accept`);
          else for (const ok of c.accept) if (ok.length >= 8 && shown.includes(ok)) problems.push(`${c.id} shows its own answer`);
        }
      }
    }
  }
  return problems;
}
