import { expect, it } from "vitest";
import { isLendable, owedTasks, sparesFor, type LessonQuestion } from "@/lib/assess/spares";

const question = (slug: string, over: Partial<LessonQuestion> = {}): LessonQuestion => ({ slug, concept: "sums", kind: "end_check", stage: "recall", format: "choice", options: null, difficulty: 1, ...over });
const task = question("task", { kind: "check" });
const slugs = (questions: LessonQuestion[], lastSeen = {}) => sparesFor(task, [task, ...questions], lastSeen).map((q) => q.slug);

it("lends easy checkpoint questions on the same idea, and leaves one of each step for the checkpoint", () => {
  expect(slugs([question("r1"), question("r2"), question("a1", { stage: "apply" }), question("a2", { stage: "apply" }), question("a3", { stage: "apply" })])).toEqual(["r1", "a1", "a2"]);
  expect(slugs([question("r1"), question("a1", { stage: "apply" }), question("task2", { kind: "check" })])).toEqual(["task2"]);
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
it("lends a kept question rather than nothing: a different question matters more than a fresh checkpoint", () => {
  expect(slugs([question("a1", { stage: "apply" }), question("r1", { difficulty: 2 })])).toEqual(["a1"]);
});
it("falls back on the lesson's other task about the idea", () => {
  expect(slugs([question("task2", { kind: "check" })])).toEqual(["task2"]);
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
  ["t3=wrong spare=right", ["t3"]],
  ["t1=waiting", []],
  ["t1=wrong t2=right", ["t1"]],
  ["t2=right t1=wrong t2=right", []],
  ["t2=right t1=wrong t2=wrong", ["t1"]],
  ["t2=right t2=wrong", ["t2"]],
])("after %s the lesson still asks %j", (list, owed) => {
  expect(owedTasks(tasks, answers(list))).toEqual(owed);
});
