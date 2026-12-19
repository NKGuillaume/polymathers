import { beforeEach, describe, expect, it, vi } from "vitest";

const rpc = vi.fn();
vi.mock("@/lib/supabase/admin", () => ({ adminClient: () => ({ schema: () => ({ rpc }) }) }));
vi.mock("@/lib/env", () => ({
  serverEnv: () => ({ AI_TUTOR_DAILY: 30, AI_GRADE_DAILY: 60, AI_GLOBAL_DAILY_CENTS: 500, AI_FAKE: false, TUTOR_MODEL: "gpt-6.3-astra", GRADER_MODEL: "gpt-4o-mini", EMBED_MODEL: "text-embedding-3-small" }),
}));
import { recordSpend, takeAiCall, worstCaseCents } from "@/lib/ai/usage";
import { centsFor } from "@/lib/ai/prices";

const U = "00000000-0000-0000-0000-000000000001";
beforeEach(() => rpc.mockReset());

describe("takeAiCall", () => {
  it.each(["ok", "unverified", "user_limit", "global_cap"])("maps %s", async (s) => {
    rpc.mockResolvedValue({ data: s, error: null });
    expect(await takeAiCall(U, "tutor")).toBe(s);
  });
  it("passes limits per kind", async () => {
    rpc.mockResolvedValue({ data: "ok", error: null });
    await takeAiCall(U, "grade");
    expect(rpc).toHaveBeenCalledWith("take_ai_call", { p_user: U, p_kind: "grade", p_user_limit: 60, p_global_cap_cents: 500, p_reserve_cents: worstCaseCents("grade") });
  });
  it("reserves the call's worst case: at least its full output cap on the configured model", () => {
    expect(worstCaseCents("tutor")).toBeGreaterThan(centsFor({ model: "gpt-6.3-astra", inputTokens: 16_000, outputTokens: 1200 }));
    expect(worstCaseCents("grade")).toBeGreaterThan(centsFor({ model: "gpt-4o-mini", inputTokens: 4000, outputTokens: 1500 }));
  });
  it("throws on unknown string, rpc error, bad kind", async () => {
    rpc.mockResolvedValue({ data: "weird", error: null });
    await expect(takeAiCall(U, "tutor")).rejects.toThrow();
    rpc.mockResolvedValue({ data: null, error: { message: "boom" } });
    await expect(takeAiCall(U, "tutor")).rejects.toThrow();
  });
  it("validates args before calling the RPC", async () => {
    rpc.mockResolvedValue({ data: "ok", error: null });
    // @ts-expect-error invalid kind
    await expect(takeAiCall(U, "x")).rejects.toThrow();
    await expect(takeAiCall("", "tutor")).rejects.toThrow();
    expect(rpc).not.toHaveBeenCalled();
  });
});

describe("recordSpend", () => {
  it("records tokens and cents", async () => {
    rpc.mockResolvedValue({ error: null });
    await recordSpend(U, { model: "text-embedding-3-small", inputTokens: 1000, outputTokens: 0 });
    expect(rpc).toHaveBeenCalledWith("add_ai_spend", { p_user: U, p_tokens: 1000, p_cents: expect.any(Number), p_release_cents: 0 });
  });
  it("releases the reservation of the call it settles", async () => {
    rpc.mockResolvedValue({ error: null });
    await recordSpend(U, { model: "gpt-6.3-astra", inputTokens: 10, outputTokens: 5 }, "tutor");
    expect(rpc).toHaveBeenCalledWith("add_ai_spend", expect.objectContaining({ p_release_cents: worstCaseCents("tutor") }));
  });
  it.each([[-1, 0], [0, -5], [NaN, 0], [0, Infinity]])("rejects bad tokens %s/%s before the RPC", async (i, o) => {
    rpc.mockResolvedValue({ error: null });
    await expect(recordSpend(U, { model: "fake", inputTokens: i, outputTokens: o })).rejects.toThrow();
    expect(rpc).not.toHaveBeenCalled();
  });
  it("throws on error", async () => {
    rpc.mockResolvedValue({ error: { message: "x" } });
    await expect(recordSpend(U, { model: "text-embedding-3-small", inputTokens: 1, outputTokens: 0 })).rejects.toThrow();
  });
});
