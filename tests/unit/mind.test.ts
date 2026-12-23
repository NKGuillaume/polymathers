import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { PASS } from "@/lib/assess/engine";
import { rank } from "@/lib/mind";

it("gives five levels to each rank, and S from 25 on", () => {
  expect([0, 4.99, 5, 10, 15, 20, 24.99, 25, 30].map(rank).join("")).toBe("EEDCBAASS");
});

it("Mind uses the same pass mark as the assessments", () => {
  const sql = readFileSync("supabase/migrations/20261223000001_mind.sql", "utf8");
  expect(Number(/c_pass constant numeric := ([\d.]+)/.exec(sql)?.[1])).toBe(PASS);
});
