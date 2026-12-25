import { describe, expect, it } from "vitest";
import { frontierConcepts } from "@/lib/stretch";

const solid = { mastery: 0.8, evidence_count: 2, due: null };
const learning = { mastery: 0.4, evidence_count: 2, due: null };
const question = (concept_id: string, completed_at: string | null) => ({ concept_id, lessons: { lesson_progress: [{ completed_at }] } });
const fromFinishedLesson = (concept_id: string) => question(concept_id, "2026-12-01T00:00:00Z");
const fromStartedLesson = (concept_id: string) => question(concept_id, null);
const prereqs = { loops: ["lists", "counting"] };
const bothLearned = { states: { lists: solid, counting: solid }, openQuestions: [fromFinishedLesson("lists"), fromFinishedLesson("counting")] };

describe("the frontier: ideas not taught yet whose every prerequisite is learned", () => {
  it("holds an untaught idea when all it builds on is learned", () => {
    expect(frontierConcepts(prereqs, bothLearned)).toEqual(new Set(["loops"]));
  });
  it("leaves out an idea when one prerequisite is new or shaky", () => {
    expect(frontierConcepts(prereqs, { ...bothLearned, states: { lists: solid } })).toEqual(new Set());
    expect(frontierConcepts(prereqs, { ...bothLearned, states: { lists: solid, counting: learning } })).toEqual(new Set());
  });
  it("does not call a prerequisite learned before its checkpoint, even when its lesson tasks went well", () => {
    expect(frontierConcepts(prereqs, { ...bothLearned, openQuestions: [fromFinishedLesson("lists"), fromStartedLesson("counting")] })).toEqual(new Set());
  });
  it("leaves out an idea once its lesson is started or it has been answered", () => {
    expect(frontierConcepts(prereqs, { ...bothLearned, openQuestions: [...bothLearned.openQuestions, fromStartedLesson("loops")] })).toEqual(new Set());
    expect(frontierConcepts(prereqs, { ...bothLearned, states: { ...bothLearned.states, loops: learning } })).toEqual(new Set());
  });
  it("leaves out an idea that builds on nothing", () => {
    expect(frontierConcepts({ loops: [] }, bothLearned)).toEqual(new Set());
  });
});
