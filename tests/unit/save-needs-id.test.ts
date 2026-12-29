import path from "node:path";
import { ESLint } from "eslint";
import { expect, it } from "vitest";

const eslint = new ESLint({ cwd: path.resolve(__dirname, "../..") });
const problems = async (call: string) =>
  (await eslint.lintText(`export const save = (learn: { rpc: (name: string, input: object) => void }) => ${call};\n`, { filePath: "lib/example.ts" }))[0].messages.map((m) => m.ruleId);

it.each(["save_attempt", "save_practice_answer"])("lint stops a call to %s that sends no answer id", async (name) => {
  expect(await problems(`learn.rpc("${name}", { p_user: "u" })`)).toEqual(["no-restricted-syntax"]);
  expect(await problems(`learn.rpc("${name}", { p_user: "u", p_answer_id: "a" })`)).toEqual([]);
});

it("lint stops crypto.randomUUID in browser code", async () => {
  const [{ messages }] = await eslint.lintText("export const id = () => crypto.randomUUID();\n", { filePath: "components/example.ts" });
  expect(messages.map((m) => m.ruleId)).toEqual(["no-restricted-properties"]);
});
