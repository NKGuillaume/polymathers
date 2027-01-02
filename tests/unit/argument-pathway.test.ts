import path from "node:path";
import { expect, it } from "vitest";
import { loadContent } from "@/lib/content/load";
import { exerciseSlug, stageOf } from "@/lib/content/schema";
import { toTask, scoreTask } from "@/lib/content/task";
import { nextItem, type EngineInput } from "@/lib/assess/engine";
import { unitRow, unitCheckpoint } from "@/lib/unit-route";

const rows = loadContent(path.resolve(__dirname, "../../content")).lessons.filter(l => l.pathway === "thinking-clearly").sort((a,b) => a.position - b.position);
const lessons = rows.filter(l => /^\d+$/.test(unitRow(l.slug)?.label ?? ""));
it("preserves both entry links and separates investigations, new cases and the publication decision", () => {
  expect(lessons.map(l => Number(unitRow(l.slug)?.label))).toEqual(Array.from({length:23}, (_,i) => i+1));
  expect(lessons[0].slug).toBe("what-is-an-argument");
  expect(lessons[6].slug).toBe("evidence-and-fallacies");
  expect(lessons.filter(l => unitRow(l.slug)?.starred)).toHaveLength(10);
  expect(rows.filter(l => unitCheckpoint(l.slug)).map(l => l.exercises.length)).toEqual([10,10,10,10]);
  expect(rows.filter(l => l.slug.startsWith("ct-incident-"))).toHaveLength(4);
  expect(rows.at(-1)?.slug).toBe("ct-capstone");
});

it("checks both the selected sentence and the repair in each argument", () => {
  for (const l of rows) for (const e of l.exercises) {
    if (e.format !== "fix" || !e.key.startsWith("ct-argument")) continue;
    const {data,solution} = toTask(e,"audit");
    for (const index of e.lines.keys()) for (const option of data.bank) {
      const score = scoreTask(JSON.stringify([index,option.key]),solution);
      expect(score === 1).toBe(index === e.wrong && option.text === e.fix);
    }
  }
});

it("a missed paragraph gets a different, shorter argument on the same idea", () => {
  for (const l of lessons) {
    const bank = l.exercises.filter(e => e.kind === "end_check").map(e => ({id:e.key,slug:exerciseSlug(l.slug,e),stage:stageOf(e),difficulty:e.difficulty,conceptId:e.concept,format:e.format}));
    const input: EngineInput = { mode:"recall",targets:l.concepts,bank,answers:[],prior:{},start:{},weak:{},prereqs:{},lastSeen:{} };
    const first = nextItem(input)!.item;
    input.answers.push({itemId:first.id,score:1});
    const full = nextItem(input)!.item;
    expect(full.id).toBe("ct-argument");
    input.answers.push({itemId:full.id,score:0});
    expect(nextItem(input)?.item.id,l.slug).toBe("ct-argument-guided");
    expect(l.exercises.find(e => e.key === full.id)).toMatchObject({format:"fix",lines:[expect.any(String),expect.any(String),expect.any(String)]});
  }
});
