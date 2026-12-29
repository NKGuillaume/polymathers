import { ESLint } from "eslint";
import { expect, it } from "vitest";

const RULE = "polymathers/no-row-delete";
const complaints = async (code: string) => {
  const [result] = await new ESLint().lintText(code, { filePath: "lib/content/sample.ts" });
  return result.messages.filter((message) => message.ruleId === RULE).length;
};

it("stops code that deletes rows, except for old links, which go after the new ones are saved", async () => {
  expect(await complaints('export const wipe = (db: Db) => db.from("exercises").delete().in("slug", ["a"]);')).toBe(1);
  expect(await complaints('export const wipe = (db: Db) => db.from("exercises").delete({ count: "exact" }).in("slug", ["a"]);')).toBe(1);
  expect(await complaints('export const saveLinks = (db: Db) => db.from("concept_links").delete().eq("concept_id", "a");')).toBe(0);
  expect(await complaints('export const forget = (seen: Map<string, number>) => seen.delete("a");')).toBe(0);
});
