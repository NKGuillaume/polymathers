import type { SupabaseClient } from "@supabase/supabase-js";

const STORED_REQUEST = /-flow-([0-9a-f]{32})-code-verifier$/;
const WRONG_SECRET = "bad_code_verifier";

export async function exchangeCode(supabase: SupabaseClient, code: string, cookieNames: string[]) {
  let result = await supabase.auth.exchangeCodeForSession(code);
  for (const name of cookieNames) {
    if (result.error?.code !== WRONG_SECRET) break;
    const flowId = STORED_REQUEST.exec(name)?.[1];
    if (flowId) result = await supabase.auth.exchangeCodeForSession(code, { flowId });
  }
  return result;
}
