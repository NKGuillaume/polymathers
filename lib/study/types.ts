export type SessionKind = "lesson" | "review" | "checkpoint";

export type QuestionPublic = {
  id: string;
  problemId: string;
  caseIndex: number;
  type: "pick" | "fill";
  prompt: string;
  choices?: string[];
  blankLabel?: string;
};

export type GradeResult = {
  correct: boolean;
  counts: boolean;
  feedback: string;
  attempt: number;
  elapsedMs: number;
};

export type SessionView = {
  id: string;
  kind: SessionKind;
  lessonId: string;
  title: string;
  status: "active" | "complete";
  asked: number;
  firstTryCorrect: number;
  firstTryTotal: number;
  question: QuestionPublic | null;
};
