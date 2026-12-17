import "server-only";
import { adminClient } from "@/lib/supabase/admin";
import { serverEnv } from "@/lib/env";
import { centsFor } from "./prices";
import type { Usage } from "./provider";

export type AiGate = "ok" | "unverified" | "user_limit" | "global_cap";
const GATES: readonly string[] = ["ok", "unverified", "user_limit", "global_cap"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function assertUser(userId: string) {
  if (typeof userId !== "string" || !UUID.test(userId)) throw new Error("invalid user id");
}

export async function takeAiCall(userId: string, kind: "tutor" | "grade"): Promise<AiGate> {
  assertUser(userId);
  if (kind !== "tutor" && kind !== "grade") throw new Error("invalid kind");
  const e = serverEnv();
  const { data, error } = await adminClient().schema("learn").rpc("take_ai_call", {
    p_user: userId,
    p_kind: kind,
    p_user_limit: kind === "tutor" ? e.AI_TUTOR_DAILY : e.AI_GRADE_DAILY,
    p_global_cap_cents: e.AI_GLOBAL_DAILY_CENTS,
  });
  if (error) throw new Error(`take_ai_call failed: ${error.message}`);
  if (typeof data !== "string" || !GATES.includes(data)) throw new Error(`take_ai_call returned ${String(data)}`);
  return data as AiGate;
}

export async function recordSpend(userId: string, usage: Usage): Promise<void> {
  assertUser(userId);
  const ok = (n: number) => Number.isFinite(n) && n >= 0;
  if (!ok(usage.inputTokens) || !ok(usage.outputTokens)) throw new Error("invalid usage");
  const tokens = usage.inputTokens + usage.outputTokens;
  const cents = centsFor(usage);
  if (!Number.isInteger(tokens) || !ok(cents)) throw new Error("invalid usage");
  const { error } = await adminClient().schema("learn").rpc("add_ai_spend", { p_user: userId, p_tokens: tokens, p_cents: cents });
  if (error) throw new Error(`add_ai_spend failed: ${error.message}`);
}
