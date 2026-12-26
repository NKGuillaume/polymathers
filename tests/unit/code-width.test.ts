import path from "node:path";
import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";

const PHONE_CODE_CHARACTERS = 36;
const CODE_BLOCK = /^```[^\n]*\n([\s\S]*?)^```/gm;
const WIDE_LINES_BEFORE_THIS_TEST: Record<string, number> = {
  "ai-engineering": 7,
  "code-hidden-language": 1,
  "code-patterns": 156,
  "data-intensive-applications": 5,
  "data-structures-and-algorithms": 21,
  "databases-and-sql": 17,
  "discrete-mathematics": 3,
  "how-computing-systems-work": 2,
  "how-the-web-works": 13,
  "human-problem-solving": 5,
  "pragmatic-programmer": 4,
  "programming-foundations": 7,
  "system-design": 29,
};

it("code in a lesson fits a phone screen, so split a long line, and lower the recorded number when an old one is split", () => {
  const wideLines = new Map<string, string[]>();
  for (const lesson of loadContent(path.resolve(__dirname, "../../content")).lessons) {
    const text = lesson.sections.flatMap((section) => [section.markdown, ...Object.values(section.levels ?? {})]).join("\n");
    const wide = [...text.matchAll(CODE_BLOCK)].flatMap(([, code]) => code.split(/\r?\n/)).filter((line) => line.length > PHONE_CODE_CHARACTERS);
    wideLines.set(lesson.pathway, [...(wideLines.get(lesson.pathway) ?? []), ...wide.map((line) => `${lesson.file}: ${line.trim()}`)]);
  }
  const changed = [...wideLines].filter(([pathway, lines]) => lines.length !== (WIDE_LINES_BEFORE_THIS_TEST[pathway] ?? 0));
  expect(changed).toEqual([]);
});
