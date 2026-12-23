import "server-only";
import { adminClient } from "@/lib/supabase/admin";
import { serverEnv } from "@/lib/env";
import { GRADE_MAX_OUTPUT_TOKENS } from "./grader";
import { centsFor } from "./prices";
import type { Usage } from "./provider";

export type AiGate = "ok" | "unverified" | "user_limit" | "global_cap";
const GATES: readonly string[] = ["ok", "unverified", "user_limit", "global_cap"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function assertUser(userId: string) {
  if (typeof userId !== "string" || !UUID.test(userId)) throw new Error("invalid user id");
}

type Kind = "grade";
const GRADE_INPUT_TOKENS = 8_000;

export function worstCaseCents(): number {
  const e = serverEnv();
  return centsFor({ model: e.AI_FAKE ? "fake" : e.GRADER_MODEL, inputTokens: GRADE_INPUT_TOKENS, outputTokens: GRADE_MAX_OUTPUT_TOKENS });
}

export async function takeAiCall(userId: string, kind: Kind): Promise<AiGate> {
  assertUser(userId);
  if (kind !== "grade") throw new Error("invalid kind");
  const e = serverEnv();
  const { data, error } = await adminClient().schema("learn").rpc("take_ai_call", {
    p_user: userId,
    p_kind: kind,
    p_user_limit: e.AI_GRADE_DAILY,
    p_global_cap_cents: e.AI_GLOBAL_DAILY_CENTS,
    p_reserve_cents: worstCaseCents(),
  });
  if (error) throw new Error(`take_ai_call failed: ${error.message}`);
  if (typeof data !== "string" || !GATES.includes(data)) throw new Error(`take_ai_call returned ${String(data)}`);
  return data as AiGate;
}

/** Records spend. `settles` names the kind whose takeAiCall reservation this call releases (once per taken slot). */
export async function recordSpend(userId: string, usage: Usage, settles?: Kind): Promise<void> {
  assertUser(userId);
  const ok = (n: number) => Number.isFinite(n) && n >= 0;
  if (!ok(usage.inputTokens) || !ok(usage.outputTokens)) throw new Error("invalid usage");
  const tokens = usage.inputTokens + usage.outputTokens;
  const cents = centsFor(usage);
  if (!Number.isInteger(tokens) || !ok(cents)) throw new Error("invalid usage");
  const { error } = await adminClient().schema("learn").rpc("add_ai_spend", {
    p_user: userId,
    p_tokens: tokens,
    p_cents: cents,
    p_release_cents: settles ? worstCaseCents() : 0,
  });
  if (error) throw new Error(`add_ai_spend failed: ${error.message}`);
}
