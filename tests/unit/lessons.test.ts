import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Inline } from "@/components/lesson/Prose";
import { ExerciseSchema } from "@/lib/content/schema";
import { loadContent } from "@/lib/content/load";
import { isTask } from "@/lib/content/task";

// Mistakes that came back again and again while writing lessons. AGENTS.md lists each rule beside its check.
const root = path.resolve(__dirname, "../..");
const tree = loadContent(path.join(root, "content"));
const IMPORTED = "understanding-the-derivative"; // the book's own text keeps its own style
const ours = tree.lessons.filter((l) => l.pathway !== IMPORTED);

describe("the real lessons", () => {
  it("ask no essay questions (the owner's rule: hands-on tasks, choices and numbers only)", () => {
    expect(tree.lessons.flatMap((l) => l.exercises.filter((e) => e.format === "text").map((e) => `${l.file}: ${e.key}`))).toEqual([]);
  });

  it("have at least two hands-on tasks for every idea (run tasks.py after build.py)", () => {
    const count = new Map<string, number>(); // over all lessons: an idea that comes back has its tasks in the first
    for (const e of tree.lessons.flatMap((l) => l.exercises)) if (isTask(e.format)) count.set(e.concept, (count.get(e.concept) ?? 0) + 1);
    const short = tree.lessons.flatMap((l) => l.concepts.filter((c) => (count.get(c) ?? 0) < 2).map((c) => `${l.file}: ${c}`));
    expect(short).toEqual([]);
  });

  it("use no en or em dashes", () => {
    const found = ours.flatMap((l) => [...JSON.stringify([l.title, l.objectives, l.sections, l.exercises]).matchAll(/.{0,25}[\u2013\u2014].{0,10}/g)].map((m) => `${l.file}: ${m[0]}`));
    expect(found).toEqual([]);
  });

  it("are counted correctly in docs/curriculum.md", () => {
    const doc = fs.readFileSync(path.join(root, "docs/curriculum.md"), "utf8");
    const wrong = tree.pathways.flatMap((p) => {
      const n = tree.lessons.filter((l) => l.pathway === p.slug).length;
      const said = new RegExp(`\\*\\*built\\*\\*: \`${p.slug}\`, (\\d+) lessons`).exec(doc)?.[1];
      if (!doc.includes(`\`${p.slug}\``)) return [`${p.slug} is missing`];
      return said && Number(said) !== n ? [`${p.slug}: says ${said} lessons, has ${n}`] : [];
    });
    expect(wrong).toEqual([]);
  });
});

describe("a task that learners would see broken", () => {
  const base = { key: "k", concept: "c", kind: "check", dimension: "application", prompt: "p", reference_answer: "r", difficulty: 2 };
  const why = (e: object) => ExerciseSchema.safeParse({ ...base, ...e }).error?.issues.map((i) => i.message).join() ?? "";

  it("is refused when its code is indented with dots", () => {
    expect(why({ format: "fix", code: true, lines: ["def f():", ".   return 1"], wrong: 1, fix: ".   return 2", decoys: [".   pass"] })).toMatch(/real spaces/);
    expect(why({ format: "fix", code: true, lines: ["def f():", "    return 1"], wrong: 1, fix: "    return 2", decoys: ["    pass"] })).toBe("");
    expect(why({ format: "blanks", code: true, text: "a = {{x}}\n    .strip()" })).toBe(""); // a method call on its own line is fine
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
