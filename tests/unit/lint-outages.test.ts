import path from "node:path";
import { ESLint } from "eslint";
import { expect, it } from "vitest";

const eslint = new ESLint({ cwd: path.resolve(__dirname, "../..") });
const problems = async (body: string) =>
  (await eslint.lintText(`export async function example(db: any, supabase: any) {\n  ${body}\n}\n`, { filePath: "lib/example.ts" }))[0].messages.filter((m) => m.ruleId === "no-restricted-syntax").length;

it("lint stops a database read that ignores its error", async () => {
  expect(await problems(`const { data } = await db.from("lessons").select("id"); return data;`)).toBe(1);
  expect(await problems(`const { data: lesson } = await db.from("lessons").select("id").single(); return lesson;`)).toBe(1);
  expect(await problems(`const [{ data }] = await Promise.all([db.from("lessons").select("id")]); return data;`)).toBe(1);
  expect(await problems(`const { data, error } = await db.from("lessons").select("id"); return error ?? data;`)).toBe(0);
});

it("lint stops a sign-in check that takes an outage for signed out", async () => {
  expect(await problems(`const { data, error } = await supabase.auth.getUser(); return error ?? data;`)).toBe(1);
});
