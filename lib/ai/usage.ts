import "server-only";
import { adminClient } from "@/lib/supabase/admin";
import { serverEnv } from "@/lib/env";
import { GRADE_MAX_OUTPUT_TOKENS } from "./grader";
import { centsFor } from "./prices";
import type { Usage } from "./provider";
import { TUTOR_MAX_OUTPUT_TOKENS } from "./tutor";

export type AiGate = "ok" | "unverified" | "user_limit" | "global_cap";
const GATES: readonly string[] = ["ok", "unverified", "user_limit", "global_cap"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function assertUser(userId: string) {
  if (typeof userId !== "string" || !UUID.test(userId)) throw new Error("invalid user id");
}

type Kind = "tutor" | "grade";
// shortcut: generous input bounds (a whole lesson plus 5 chunks, message and selection is ~60k chars today; a grade prompt
// with a 4000-char answer is ~3k tokens), not measured per call; measure the built prompt if lessons grow past ~80k chars
const TUTOR_INPUT_TOKENS = 24_000;
const QUERY_EMBED_TOKENS = 1_000;
const GRADE_INPUT_TOKENS = 8_000;

/** The most one call of this kind can cost: reserved under the global cap at the gate, released when its spend lands. */
export function worstCaseCents(kind: Kind): number {
  const e = serverEnv();
  const m = (model: string) => (e.AI_FAKE ? "fake" : model);
  return kind === "tutor"
    ? centsFor({ model: m(e.TUTOR_MODEL), inputTokens: TUTOR_INPUT_TOKENS, outputTokens: TUTOR_MAX_OUTPUT_TOKENS }) +
        centsFor({ model: m(e.EMBED_MODEL), inputTokens: QUERY_EMBED_TOKENS, outputTokens: 0 })
    : centsFor({ model: m(e.GRADER_MODEL), inputTokens: GRADE_INPUT_TOKENS, outputTokens: GRADE_MAX_OUTPUT_TOKENS });
}

export async function takeAiCall(userId: string, kind: Kind): Promise<AiGate> {
  assertUser(userId);
  if (kind !== "tutor" && kind !== "grade") throw new Error("invalid kind");
  const e = serverEnv();
  const { data, error } = await adminClient().schema("learn").rpc("take_ai_call", {
    p_user: userId,
    p_kind: kind,
    p_user_limit: kind === "tutor" ? e.AI_TUTOR_DAILY : e.AI_GRADE_DAILY,
    p_global_cap_cents: e.AI_GLOBAL_DAILY_CENTS,
    p_reserve_cents: worstCaseCents(kind),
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
    p_release_cents: settles ? worstCaseCents(settles) : 0,
  });
  if (error) throw new Error(`add_ai_spend failed: ${error.message}`);
}
