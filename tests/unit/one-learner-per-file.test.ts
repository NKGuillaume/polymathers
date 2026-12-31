import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";

const FOLDER = path.resolve(__dirname, "../../e2e");
const learnersWipedBy = (code: string) => {
  const named = [...code.matchAll(/const (\w+) = await userId\("(\w+)"\)/g)].filter(([, variable]) => code.includes(`cleanupLearner(${variable})`)).map(([, , learner]) => learner);
  const direct = [...code.matchAll(/cleanupLearner\(await userId\("(\w+)"\)\)/g)].map(([, learner]) => learner);
  return new Set([...named, ...direct]);
};

it("no two browser test files wipe the same practice learner, because the files run at the same time", () => {
  const wipedIn: Record<string, string[]> = {};
  for (const file of readdirSync(FOLDER).filter((name) => name.endsWith(".spec.ts")))
    for (const learner of learnersWipedBy(readFileSync(path.join(FOLDER, file), "utf8"))) (wipedIn[learner] ??= []).push(file);
  expect(Object.keys(wipedIn).length).toBeGreaterThan(0);
  expect(Object.fromEntries(Object.entries(wipedIn).filter(([, files]) => files.length > 1))).toEqual({});
});
