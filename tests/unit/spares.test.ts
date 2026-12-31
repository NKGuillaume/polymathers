import { expect, it } from "vitest";
import { isLendable, owedTasks, sparesFor, type LessonQuestion } from "@/lib/assess/spares";

const question = (slug: string, over: Partial<LessonQuestion> = {}): LessonQuestion => ({ slug, concept: "sums", kind: "end_check", stage: "recall", format: "choice", options: null, difficulty: 1, ...over });
const task = question("task", { kind: "check" });
const slugs = (questions: LessonQuestion[], lastSeen = {}) => sparesFor(task, [task, ...questions], lastSeen).map((q) => q.slug);

it("lends easy checkpoint questions on the same idea, then all but one of those kept for the checkpoint", () => {
  expect(slugs([question("r1"), question("r2"), question("a1", { stage: "apply" }), question("a2", { stage: "apply" }), question("a3", { stage: "apply" })])).toEqual(["r1", "a1", "a2", "a3"]);
});
it("never lends a harder step, a written answer, a typed gap or another idea", () => {
  const no = [question("d", { stage: "distinguish" }), question("t", { format: "text" }), question("y", { format: "blanks", options: { typed: true } }), question("n", { stage: null })];
  for (const q of no) expect(isLendable(q), q.slug).toBe(false);
  expect(slugs([...no, question("o1", { concept: "other" }), question("o2", { concept: "other" })])).toEqual([]);
});
it("a question that cannot be lent is the one that stays for the checkpoint", () => {
  expect(slugs([question("r1"), question("r2"), question("written", { format: "text" })])).toEqual(["r1", "r2"]);
});
it("lends the easiest first, the same ones on every visit, and the ones seen before last", () => {
  const bank = [question("r3", { difficulty: 3 }), question("r1"), question("r2")];
  expect(slugs(bank)).toEqual(["r1", "r2"]);
  expect(slugs(bank, { r1: 5 })).toEqual(["r2", "r1"]);
});
it("keeps no question back when the checkpoint has an easy one that cannot be lent", () => {
  const typed = question("typed", { format: "blanks", options: { typed: true } });
  expect(slugs([typed, question("a1", { stage: "apply" }), question("a2", { stage: "apply" })])).toEqual(["a1", "a2"]);
  const typedApply = { ...typed, stage: "apply" as const };
  expect(slugs([typedApply, question("a1", { stage: "apply" }), question("r1")])).toEqual(["a1"]);
});
it("lends a kept question rather than nothing: a different question matters more than a fresh checkpoint", () => {
  expect(slugs([question("a1", { stage: "apply" }), question("r1", { difficulty: 2 }), question("task2", { kind: "check" })])).toEqual(["a1"]);
});

it("brings the task's own cases, least recently seen first, then checkpoint questions", () => {
  const bank = [question("r1"), question("r2"), question("lesson--task--one", { kind: "check" }), question("lesson--task--two", { kind: "check" }), question("lesson--task2--one", { kind: "check" })];
  const own = (lastSeen = {}) => sparesFor({ ...task, slug: "lesson--task" }, bank, lastSeen).map((q) => q.slug);
  expect(own()).toEqual(["lesson--task--one", "lesson--task--two", "r1"]);
  expect(own({ "lesson--task--one": 5 })).toEqual(["lesson--task--two", "lesson--task--one", "r1"]);
});
it("a right answer to a case settles its own task, not another one on the idea", () => {
  const two = [{ slug: "l--t1", concept: "sums" }, { slug: "l--t2", concept: "sums" }];
  const wrong = two.map((t) => ({ ...t, score: 0 }));
  expect(owedTasks(two, [...wrong, { slug: "l--t2--two", concept: "sums", score: 1 }])).toEqual(["l--t1"]);
});

const tasks = [{ slug: "t1", concept: "sums" }, { slug: "t2", concept: "sums" }, { slug: "t3", concept: "lists" }];
const answers = (list: string) => list.split(" ").filter(Boolean).map((a) => {
  const [slug, mark] = a.split("=");
  const score = { right: 1, wrong: 0, waiting: null }[mark]!;
  return { slug, concept: tasks.find((t) => t.slug === slug)?.concept ?? "sums", score };
});
it.each([
  ["", []],
  ["t1=right t2=wrong", ["t2"]],
  ["t1=wrong t1=wrong", ["t1"]],
  ["t1=wrong t1=right", []],
  ["t1=wrong spare=wrong", ["t1"]],
  ["t1=wrong spare=wrong spare=right", []],
  ["t1=wrong t2=wrong spare=right", ["t2"]],
  ["t1=wrong t2=wrong spare=wrong", ["t2", "t1"]],
  ["t1=wrong t2=wrong spare=wrong spare=right t1=right", []],
  ["t3=wrong spare=right", ["t3"]],
  ["t1=waiting", []],
  ["t1=wrong t2=right", ["t1"]],
  ["t1=wrong t2=right t1=wrong t2=right", ["t1"]],
  ["t2=right t2=wrong", ["t2"]],
])("after %s the lesson still asks %j", (list, owed) => {
  expect(owedTasks(tasks, answers(list))).toEqual(owed);
});
