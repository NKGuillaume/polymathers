import { describe, expect, it } from "vitest";
import { parseServerEnv } from "@/lib/env";

const minimalEnv = {
  SUPABASE_URL: "http://localhost:54321",
  SUPABASE_ANON_KEY: "anon",
  SUPABASE_SERVICE_ROLE_KEY: "service",
  TUTOR_MODEL: "gpt-6.3-astra",
  GRADER_MODEL: "gpt-6.1-terra",
  EMBED_MODEL: "text-embedding-3-small",
  TURNSTILE_SECRET_KEY: "ts",
};

describe("parseServerEnv", () => {
  it("names every missing key", () => {
    expect(() => parseServerEnv({})).toThrow(/SUPABASE_URL[\s\S]*SUPABASE_SERVICE_ROLE_KEY/);
  });
  it("defaults limits and lets AI_FAKE skip the OpenAI key", () => {
    const e = parseServerEnv({ ...minimalEnv, AI_FAKE: "1" });
    expect([e.AI_TUTOR_DAILY, e.AI_GRADE_DAILY, e.AI_GLOBAL_DAILY_CENTS]).toEqual([30, 60, 500]);
    expect(e.SIGNUPS_OPEN).toBe(true); // an emergency off switch, on by default
  });
  it("treats empty values, as .env.example ships them, as unset", () => {
    const e = parseServerEnv({ ...minimalEnv, AI_FAKE: "1", SIGNUPS_OPEN: "", AI_GLOBAL_DAILY_CENTS: "", AI_TUTOR_DAILY: "" });
    expect([e.SIGNUPS_OPEN, e.AI_GLOBAL_DAILY_CENTS, e.AI_TUTOR_DAILY]).toEqual([true, 500, 30]);
  });
  it("rejects models missing from the price table unless AI_FAKE", () => {
    const bad = { ...minimalEnv, OPENAI_API_KEY: "k", TUTOR_MODEL: "unpriced" };
    expect(() => parseServerEnv(bad)).toThrow(/TUTOR_MODEL/);
    expect(() => parseServerEnv({ ...bad, AI_FAKE: "1" })).not.toThrow();
  });
  it("requires OPENAI_API_KEY unless AI_FAKE", () => {
    expect(() => parseServerEnv(minimalEnv)).toThrow(/OPENAI_API_KEY/);
  });
});
