import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const tree = loadContent(path.resolve(__dirname, "../../content"));

const GUARDED = ["mathematics/", "physics/", "computer-science/programming-foundations/", "computer-science/data-structures-and-algorithms/", "computer-science/databases-and-sql/", "computer-science/computer-systems/", "software-engineering/system-design/", "software-engineering/system-design-interview/", "software-engineering/data-intensive-applications/", "computer-science/how-the-web-works/", "computer-science/code-hidden-language/", "software-engineering/philosophy-of-software-design/", "software-engineering/pragmatic-programmer/", "artificial-intelligence/how-ai-works/", "computer-science/hello-world-algorithms/", "philosophy/", "psychology/", "artificial-intelligence/ai-engineering/", "computer-science/code-patterns/", "software-engineering/behavioral-interview-preparation/", "computer-science/how-computing-systems-work/", "computer-science/coding-interview-practice/"];

describe("the guarded subjects and pathways", () => {
  it.each(["distinguish", "transfer"])("have a %s question for every idea, so that reviews can get harder", (stage) => {
    const lessons = tree.lessons.filter((l) => GUARDED.some((g) => `${l.subject}/${l.pathway}/`.startsWith(g)));
    const asked = new Set(tree.lessons.flatMap((l) => l.exercises.filter((e) => e.stage === stage).map((e) => e.concept)));
    expect(GUARDED.filter((g) => !lessons.some((l) => `${l.subject}/${l.pathway}/`.startsWith(g)))).toEqual([]);
    expect([...new Set(lessons.flatMap((l) => l.concepts))].filter((c) => !asked.has(c))).toEqual([]);
  });
});
