import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { gradeByRule, parseNumber, SKIP } from "@/lib/assess/rule";

it("parseNumber reads what learners type", () => {
  const cases: [string, number | null][] = [
    ["12.8", 12.8], [" -7 ", -7], ["\u22127", -7], ["1/2", 0.5], ["-1 / 4", -0.25], ["1,200", 1200], [".25", 0.25], ["+3", 3], ["3.", 3],
    ["", null], ["abc", null], ["1/0", null], ["12 m", null], ["1,2", null], ["1e999", null], ["1/2/3", null],
  ];
  for (const [raw, want] of cases) expect(parseNumber(raw), raw).toBe(want);
});

it("parseNumber reads number words up to twenty, and nothing that only looks like one", () => {
  const cases: [string, number | null][] = [["five", 5], [" Twenty ", 20], ["zero", 0], ["fife", null], ["twenty one", null], ["five5", null]];
  for (const [raw, want] of cases) expect(parseNumber(raw), raw).toBe(want);
  expect(gradeByRule("numeric", "five", { value: 5 }, "")!.score).toBe(1);
});

it("grades choice and numeric by rule, with the note for a wrong choice", () => {
  const key = { correct: "b", notes: { a: "Upside down." } };
  expect(gradeByRule("choice", "b", key, "Why.")).toMatchObject({ score: 1, grade: { misconceptions: [], feedback: "Why." } });
  expect(gradeByRule("choice", "a", key, "Why.")).toMatchObject({ score: 0, grade: { misconceptions: ["Upside down."] } });
  expect(gradeByRule("numeric", "2.0504", { value: 2.05, tolerance: 0.0005 }, "")!.score).toBe(1);
  expect(gradeByRule("numeric", "2.06", { value: 2.05, tolerance: 0.0005 }, "")!.score).toBe(0);
  expect(gradeByRule("numeric", "0.30000000000000004", { value: 0.3, tolerance: 0 }, "")!.score).toBe(1);
});

it("a skipped question scores 0 in every format; other text answers need the rubric", () => {
  for (const f of ["choice", "numeric", "text"]) expect(gradeByRule(f, SKIP, null, "Why.")).toMatchObject({ score: 0, grade: { feedback: "Why." } });
  expect(gradeByRule("text", "an answer", null, "")).toBeNull();
});

it("the database marks a skipped answer by the same words the button sends", () => {
  const dir = path.resolve(__dirname, "../../supabase/migrations");
  const sql = readdirSync(dir).sort().map((f) => readFileSync(path.join(dir, f), "utf8")).join("\n");
  const words = [...sql.matchAll(/skipped boolean .*answer = '((?:[^']|'')*)'/g)].at(-1)?.[1].replaceAll("''", "'");
  expect(words).toBe(SKIP);
});
