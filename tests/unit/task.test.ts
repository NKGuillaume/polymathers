import { describe, expect, it } from "vitest";
import { gradeByRule } from "@/lib/assess/rule";
import { ExerciseSchema, stageOf } from "@/lib/content/schema";
import { FigureSchema } from "@/lib/content/figure";
import { lessonSteps, splitCards } from "@/lib/content/steps";
import { readAnswer, scoreTask, toTask } from "@/lib/content/task";

const base = { key: "k", concept: "c", kind: "check", dimension: "application", prompt: "p", reference_answer: "Because.", difficulty: 2 };
const make = (o: object) => ExerciseSchema.parse({ ...base, ...o }) as Parameters<typeof toTask>[0];
const blanks = make({ format: "blanks", text: "a {{b}} c {{d}}", decoys: ["x"] });
const fix = make({ format: "fix", lines: ["one", "too"], wrong: 1, fix: "two", decoys: ["tue"] });
const order = make({ format: "order", items: ["1", "2", "3"] });
const sort = make({ format: "sort", groups: { Odd: ["1", "3"], Even: ["2"] } });

describe("tasks", () => {
  it("the shown part never holds the answer, and the solution scores 1", () => {
    for (const e of [blanks, fix, order, sort]) {
      const { data, solution } = toTask(e, "s");
      expect(scoreTask(JSON.stringify(solution), solution)).toBe(1);
      expect(toTask(e, "s")).toEqual({ data, solution });
      expect(gradeByRule(e.format, JSON.stringify(solution), { solution }, "Because.")).toMatchObject({ score: 1 });
    }
    expect(toTask(blanks, "s").data.text).toBe("a {{}} c {{}}");
  });
  it("never deals an order task already solved", () => {
    for (let i = 0; i < 50; i++) expect(toTask(order, `s${i}`).data.bank.map((t) => t.text)).not.toEqual(["1", "2", "3"]);
  });
  it("part marks stay below a pass, and junk scores 0", () => {
    const { solution } = toTask(blanks, "s");
    expect(scoreTask(JSON.stringify([solution[0], "no"]), solution)).toBe(0.5);
    for (const junk of ["", "{}", "[1]", "null", '[{"a":1},2]']) expect(scoreTask(junk, solution)).toBe(0);
    expect(readAnswer("[1,2]", 2)).toEqual([1, 2]);
  });
  it("a task inside the lesson counts as recall at most", () => {
    expect(stageOf(fix)).toBe("recall");
    expect(stageOf({ ...fix, kind: "end_check" })).toBe("apply");
  });
  it("refuses tasks that cannot be solved fairly", () => {
    const bad = [
      { format: "blanks", text: "no gaps" }, { format: "blanks", text: "{{a}}", decoys: ["a"] },
      { format: "fix", lines: ["a", "b"], wrong: 2, fix: "c", decoys: ["d"] }, { format: "fix", lines: ["a", "b"], wrong: 1, fix: "b", decoys: ["d"] },
      { format: "order", items: ["a", "a", "b"] }, { format: "sort", groups: { A: ["x"], B: ["x"] } }, { format: "sort", groups: { A: ["x"] } },
    ];
    for (const b of bad) expect(ExerciseSchema.safeParse({ ...base, ...b }).success, JSON.stringify(b)).toBe(false);
  });
});

describe("sort group names", () => {
  it('refuses a group named "Check", which clashes with the Check button', () => {
    for (const name of ["Check", " check ", "CHECK"]) expect(() => make({ format: "sort", groups: { [name]: ["1"], Even: ["2"] } })).toThrow(/Check button/);
    expect(() => make({ format: "sort", groups: { "Check first": ["1"], Even: ["2"] } })).not.toThrow();
  });
});

describe("steps", () => {
  it("cuts text into cards and keeps code with the line that introduces it", () => {
    const long = Array(40).fill("word").join(" ");
    expect(splitCards(`${long}\n\n${long}`)).toHaveLength(2);
    expect(splitCards(`${long}\n\n\`\`\`python\na = 1\n\nb = 2\n\`\`\``)).toHaveLength(1);
    expect(splitCards(`${long} so:\n\n${long}`)).toHaveLength(1);
  });
  const sec = (key: string, concept?: string) => ({ key, title: key, locator: "", markdown: "mid", ...(concept && { concept, levels: { beginner: "easy", advanced: "hard" } }) });
  const figure = FigureSchema.parse({ kind: "flow", alt: "One step leads down to the next step, and nothing else.", caption: "a figure", steps: [{ t: "one" }, { t: "two" }] });
  it("never leaves one short sentence alone on the last card", () => {
    const long = "word ".repeat(50).trim();
    const cards = (end: string) => lessonSteps([{ ...sec("a", "ca"), levels: {}, markdown: `${long}\n\n${end}` }], {}, []);
    expect(cards("One last short sentence stands here.")).toHaveLength(1);
    expect(cards(long)).toHaveLength(2);
  });
  it("puts each idea's tasks after it, at the learner's level, and leaves unmarked sections to the reading page", () => {
    const steps = lessonSteps([{ ...sec("a", "ca"), figures: [figure] }, sec("b", "cb"), sec("sources")], { cb: "advanced" }, [{ slug: "t2", concept: "cb" }, { slug: "t1", concept: "ca" }]);
    expect(steps.map((s) => (s.kind === "card" ? s.markdown : s.kind === "task" ? s.slug : `${s.lead}, ${s.figure.caption}`))).toEqual(["easy", "mid, a figure", "t1", "hard", "t2"]);
  });
  it("opens each idea with the simple text, and puts the first of three or more tasks right after it", () => {
    const run = (level?: "beginner" | "intermediate", n = 3) => lessonSteps([sec("a", "ca")], level ? { ca: level } : {}, ["t1", "t2", "t3"].slice(0, n).map((slug) => ({ slug, concept: "ca" }))).map((s) => (s.kind === "card" ? s.markdown : s.kind === "task" ? s.slug : ""));
    expect(run()).toEqual(["easy", "t1", "mid", "t2", "t3"]);
    expect(run("intermediate", 2)).toEqual(["easy", "mid", "t1", "t2"]);
    expect(run("beginner")).toEqual(["easy", "t1", "t2", "t3"]);
  });
  it("puts the words that lead into a figure on the same screen, unless they are many", () => {
    const long = "word ".repeat(60).trim();
    const run = (markdown: string) => lessonSteps([{ ...sec("a", "ca"), levels: {}, markdown, figures: [figure, figure] }], {}, []).map((s) => (s.kind === "figure" ? (s.lead ?? "figure") : s.kind));
    expect(run(`${long}\n\nA short end of a few more words.`)).toEqual(["card", "A short end of a few more words.", "figure"]);
    expect(run(`${long}\n\n${long}`)).toEqual(["card", "card", "figure", "figure"]);
    expect(run("Only a short text.")).toEqual(["Only a short text.", "figure"]);
  });
});
