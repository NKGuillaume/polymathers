import path from "node:path";
import { ESLint } from "eslint";
import { expect, it } from "vitest";

const eslint = new ESLint({ cwd: path.resolve(__dirname, "../..") });
const problems = async (body: string) =>
  (await eslint.lintText(`export async function example(db: any, supabase: any) {\n  ${body}\n}\n`, { filePath: "lib/example.ts" }))[0].messages.filter((m) => m.ruleId?.startsWith("outages/")).length;

it("lint stops a database read that ignores its error", async () => {
  expect(await problems(`const { data } = await db.from("lessons").select("id"); return data;`)).toBe(1);
  expect(await problems(`const { data: lesson } = await db.from("lessons").select("id").single(); return lesson;`)).toBe(1);
  expect(await problems(`const [{ data }] = await Promise.all([db.from("lessons").select("id")]); return data;`)).toBe(1);
  expect(await problems(`const { data, error } = await db.from("lessons").select("id"); return error ?? data;`)).toBe(0);
});

it("lint stops a result whose data is used while its error is never looked at", async () => {
  expect(await problems(`const profile = await db.from("profiles").select("timezone"); return profile.data;`)).toBe(1);
  expect(await problems(`const [lessons, profile] = await Promise.all([db.from("lessons"), db.from("profiles")]); return lessons.error ?? profile.data?.timezone;`)).toBe(1);
  expect(await problems(`const profile = await db.from("profiles").select("timezone"); if (profile.error) throw profile.error; return profile.data;`)).toBe(0);
  expect(await problems(`const profile = await db.from("profiles").select("timezone"); for (const read of [profile]) if (read.error) throw read.error; return profile.data;`)).toBe(0);
});

it("lint leaves alone results that have no error to look at, or that throw by themselves", async () => {
  expect(await problems(`const { data } = await supabase.json(); return data;`)).toBe(0);
  expect(await problems(`const { data } = await db.from("lessons").select("id").throwOnError(); return data;`)).toBe(0);
  expect(await problems(`const { data, ...rest } = await db.from("lessons").select("id"); return rest.error ?? data;`)).toBe(0);
  expect(await problems(`const { data: { data }, error } = await db.from("lessons").select("id"); return error ?? data;`)).toBe(0);
});

it("lint stops a sign-in check that takes an outage for signed out", async () => {
  expect(await problems(`const { data, error } = await supabase.auth.getUser(); return error ?? data;`)).toBe(1);
});

it("no lint rule is set twice, because the later setting silently replaces the first", async () => {
  const { default: blocks } = await import("../../eslint.config.mjs");
  const banLists = (blocks as { rules?: object }[]).flatMap((block) => Object.keys(block.rules ?? {})).filter((name) => name.startsWith("no-restricted-"));
  expect(banLists).toEqual([...new Set(banLists)]);
});
