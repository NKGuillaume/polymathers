import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Inline } from "@/components/lesson/Prose";
import { sparesFor } from "@/lib/assess/spares";
import { ExerciseSchema, exerciseSlug, stageOf, taskOfCase, type Level, type LessonDoc } from "@/lib/content/schema";
import { loadContent } from "@/lib/content/load";
import { lessonSteps, pageOf } from "@/lib/content/steps";
import { isTask } from "@/lib/content/task";
import { answered, begin } from "@/lib/lesson-flow";
import { PAGE_MAX_LENGTH } from "@/lib/lesson-page";

const root = path.resolve(__dirname, "../..");
const tree = loadContent(path.join(root, "content"));
const IMPORTED = "understanding-the-derivative";
const ours = tree.lessons.filter((l) => l.pathway !== IMPORTED);

const HANDS_ON_PATHWAY = "tastes-as-arrows";
const LONGEST_TITLE_ON_A_PHONE = 33;
const CUT_OFF_BUT_LIVE = "matching-songs-by-mood";
const PARKED_PATHWAYS = ["coding-interview-practice", "behavioral-interview-preparation"];

function asked(lesson: LessonDoc) {
  const questions = lesson.exercises.map((e) => ({ slug: exerciseSlug(lesson.slug, e), concept: e.concept, kind: e.kind, stage: stageOf(e), format: e.format, difficulty: e.difficulty, options: { typed: "typed" in e && e.typed } }));
  return { questions, tasks: questions.filter((q) => q.kind === "check" && !taskOfCase(q.slug)) };
}

describe("the real lessons", () => {
  it("ask no essay questions (the owner's rule: hands-on tasks, choices and numbers only)", () => {
    expect(tree.lessons.flatMap((l) => l.exercises.filter((e) => e.format === "text").map((e) => `${l.file}: ${e.key}`))).toEqual([]);
  });

  it("have at least two hands-on tasks for every idea (run tasks.py after build.py)", () => {
    const count = new Map<string, number>();
    for (const e of tree.lessons.flatMap((l) => l.exercises)) if (isTask(e.format)) count.set(e.concept, (count.get(e.concept) ?? 0) + 1);
    const short = tree.lessons.flatMap((l) => l.concepts.filter((c) => (count.get(c) ?? 0) < 2).map((c) => `${l.file}: ${c}`));
    expect(short).toEqual([]);
  });

  it("always have a different question on the idea for a learner who misses a task", () => {
    const repeats = tree.lessons.flatMap((lesson) => {
      const { tasks, questions } = asked(lesson);
      return tasks.filter((q) => !sparesFor(q, questions, {}).length).map((q) => `${lesson.file}: ${q.slug}`);
    });
    expect(repeats).toEqual([]);
  });

  it("bring two different questions to a learner who misses two tasks on one idea", () => {
    const repeats = tree.lessons.filter((lesson) => !PARKED_PATHWAYS.includes(lesson.pathway)).flatMap((lesson) => {
      const { tasks, questions } = asked(lesson);
      const pairs = tasks.flatMap((one, i) => tasks.slice(i + 1).filter((other) => other.concept === one.concept).map((other) => [one, other]));
      return pairs.filter((pair) => {
        const screens = pair.map((question) => ({ kind: "task" as const, page: "", section: "idea", question, spares: sparesFor(question, questions, {}) }));
        const { stops } = pair.reduce((flow) => ({ ...answered(flow, screens, false), at: flow.at + 1 }), begin(screens));
        return new Set(stops.map((stop) => stop.question)).size < stops.length;
      }).map(([one, other]) => `${lesson.file}: ${one.slug} and ${other.slug}, write a case (case_of) for one of them`);
    });
    expect(repeats).toEqual([]);
  });

  it("name each page once and briefly, so a learner comes back to the right one", () => {
    const levels: Level[] = ["beginner", "intermediate", "advanced"];
    const wrong = levels.flatMap((level) => tree.lessons.flatMap((lesson) => {
      const pages = lessonSteps(lesson.sections, Object.fromEntries(lesson.concepts.map((concept) => [concept, level])), asked(lesson).tasks).map(pageOf);
      return pages.filter((page, i) => pages.indexOf(page) !== i || page.length > PAGE_MAX_LENGTH).map((page) => `${lesson.file}, ${level}: ${page}`);
    }));
    expect(wrong).toEqual([]);
  });

  it("have a checkpoint question for every idea, or its result would say it is waiting to be graded for ever", () => {
    const asked = new Map<string, Set<string>>();
    const unasked = tree.lessons.flatMap((lesson) => {
      const soFar = asked.get(lesson.pathway) ?? new Set<string>();
      asked.set(lesson.pathway, soFar);
      for (const exercise of lesson.exercises) if (exercise.kind === "end_check") soFar.add(exercise.concept);
      return lesson.concepts.filter((concept) => !soFar.has(concept)).map((concept) => `${lesson.file}: ${concept}`);
    });
    expect(unasked).toEqual([]);
  });

  it("store a question named transfer as transfer or connect, so reviews can find it", () => {
    const wrong = tree.lessons.flatMap((l) => l.exercises.filter((e) => e.key.endsWith("-transfer") && !["transfer", "connect"].includes(e.stage ?? "")).map((e) => `${l.file}: ${e.key}`));
    expect(wrong).toEqual([]);
  });

  it("gives every hands-on lesson a title that fits the top bar of a phone", () => {
    const cutOff = ours.filter((l) => l.pathway === HANDS_ON_PATHWAY && l.slug !== CUT_OFF_BUT_LIVE && l.title.length > LONGEST_TITLE_ON_A_PHONE);
    expect(cutOff.map((l) => l.title)).toEqual([]);
  });

  it("use no en or em dashes", () => {
    const found = ours.flatMap((l) => [...JSON.stringify([l.title, l.objectives, l.sections, l.exercises]).matchAll(/.{0,25}[\u2013\u2014].{0,10}/g)].map((m) => `${l.file}: ${m[0]}`));
    expect(found).toEqual([]);
  });
});

describe("a task that learners would see broken", () => {
  const base = { key: "k", concept: "c", kind: "check", dimension: "application", prompt: "p", reference_answer: "r", difficulty: 2 };
  const why = (e: object) => ExerciseSchema.safeParse({ ...base, ...e }).error?.issues.map((i) => i.message).join() ?? "";

  it("is refused when its code is indented with dots", () => {
    expect(why({ format: "fix", code: true, lines: ["def f():", ".   return 1"], wrong: 1, fix: ".   return 2", decoys: [".   pass"] })).toMatch(/real spaces/);
    expect(why({ format: "fix", code: true, lines: ["def f():", "    return 1"], wrong: 1, fix: "    return 2", decoys: ["    pass"] })).toBe("");
    expect(why({ format: "blanks", code: true, text: "a = {{x}}\n    .strip()" })).toBe("");
  });

  it("is refused when two gaps hold the same number", () => {
    expect(why({ format: "blanks", text: "{{2}} plus {{2.0}}" })).toMatch(/must differ/);
  });
});

it("a label stays one line of text, whatever it starts with", () => {
  for (const s of ["+ 3 and", "- 5", "18. May", "# 5", "> 2", "* x", "---"]) {
    const html = renderToStaticMarkup(createElement(Inline, { markdown: s }));
    expect(html).not.toMatch(/<(ul|ol|li|h1|blockquote|hr)/);
    expect(html.replace(/<[^>]+>/g, "").replaceAll("&gt;", ">").trim()).toBe(s);
  }
});
