import { describe, expect, it } from "vitest";
import { parseServerEnv } from "@/lib/env";

const minimalEnv = {
  SUPABASE_URL: "http://localhost:54321",
  SUPABASE_ANON_KEY: "anon",
  SUPABASE_SERVICE_ROLE_KEY: "service",
  TUTOR_MODEL: "t",
  GRADER_MODEL: "g",
  EMBED_MODEL: "e",
  TURNSTILE_SECRET_KEY: "ts",
};

describe("parseServerEnv", () => {
  it("names every missing key", () => {
    expect(() => parseServerEnv({})).toThrow(/SUPABASE_URL[\s\S]*SUPABASE_SERVICE_ROLE_KEY/);
  });
  it("defaults limits and lets AI_FAKE skip the OpenAI key", () => {
    const e = parseServerEnv({ ...minimalEnv, AI_FAKE: "1" });
    expect([e.AI_TUTOR_DAILY, e.AI_GRADE_DAILY, e.AI_GLOBAL_DAILY_CENTS]).toEqual([30, 60, 500]);
    expect(e.SIGNUPS_OPEN).toBe(false);
  });
  it("requires OPENAI_API_KEY unless AI_FAKE", () => {
    expect(() => parseServerEnv(minimalEnv)).toThrow(/OPENAI_API_KEY/);
  });
});
