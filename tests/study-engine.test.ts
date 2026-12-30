import { describe, expect, it } from "vitest";
import { catalogProblems, getProgress, getSession, startSession, submitAnswer } from "@/lib/study/engine";

describe("study engine", () => {
  it("catalog has no impossible accepts", () => {
    expect(catalogProblems()).toEqual([]);
  });

  it("a wrong-typed answer does not burn the first try", () => {
    const started = startSession({ learnerId: "learner_breaktest01", kind: "lesson", lessonId: "ds-5-hash-tables" });
    expect("error" in started).toBe(false);
    if ("error" in started) return;
    const bad = submitAnswer({ learnerId: "learner_breaktest01", sessionId: started.id, answer: "1" });
    expect("error" in bad).toBe(true);
    const again = getSession(started.id, "learner_breaktest01");
    expect("error" in again).toBe(false);
    if ("error" in again) return;
    expect(again.asked).toBe(0);
    expect(again.firstTryTotal).toBe(0);
    expect(again.question?.id).toBe(started.question?.id);
  });

  it("a miss returns a different case and the retry does not count", () => {
    const id = "learner_breaktest02";
    const started = startSession({ learnerId: id, kind: "lesson", lessonId: "ds-5-hash-tables" });
    if ("error" in started) throw new Error(started.error);
    const miss = submitAnswer({ learnerId: id, sessionId: started.id, answer: 0, confidence: "high" });
    if ("error" in miss) throw new Error(miss.error);
    expect(miss.correct).toBe(false);
    expect(miss.counts).toBe(true);
    expect(miss.session.question?.id).not.toBe(started.question?.id);
    expect(miss.session.question?.problemId).toBe(started.question?.problemId);
    const retry = submitAnswer({ learnerId: id, sessionId: started.id, answer: 1, confidence: "low" });
    if ("error" in retry) throw new Error(retry.error);
    expect(retry.correct).toBe(true);
    expect(retry.counts).toBe(false);
    const slot = getProgress(id).lessons[0]?.problems.find((p) => p.problemId === "slot");
    expect(slot?.firstTryDays).toEqual([]);
  });

  it("another learner cannot read the session", () => {
    const started = startSession({ learnerId: "learner_breaktest03", kind: "review", lessonId: "ds-5-hash-tables" });
    if ("error" in started) throw new Error(started.error);
    expect("error" in getSession(started.id, "learner_other0001")).toBe(true);
  });

  it("the question payload does not contain the answer key", () => {
    const started = startSession({ learnerId: "learner_breaktest04", kind: "lesson", lessonId: "ds-5-hash-tables" });
    if ("error" in started) throw new Error(started.error);
    const blob = JSON.stringify(started);
    expect(blob.includes("accept")).toBe(false);
    expect(blob.includes("feedbackRight")).toBe(false);
    expect(blob.includes("loans.get")).toBe(false);
  });

  it("an impossible study date is refused", () => {
    const started = startSession({
      learnerId: "learner_breaktest05",
      kind: "lesson",
      lessonId: "ds-5-hash-tables",
      studyDate: "2026-13-40",
    });
    expect("error" in started).toBe(true);
  });

  it("a finished session cannot be graded again", () => {
    const id = "learner_breaktest06";
    const started = startSession({ learnerId: id, kind: "review", lessonId: "ds-5-hash-tables" });
    if ("error" in started) throw new Error(started.error);
    const done = submitAnswer({ learnerId: id, sessionId: started.id, answer: 0 });
    if ("error" in done) throw new Error(done.error);
    expect(done.session.status).toBe("complete");
    const again = submitAnswer({ learnerId: id, sessionId: started.id, answer: 0 });
    expect("error" in again).toBe(true);
  });
});
