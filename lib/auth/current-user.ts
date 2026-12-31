import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isOutage, isRateLimited } from "@/lib/auth/http";
import { LONGEST_SIGN_IN_CHECK_MS, settleWithin } from "@/lib/supabase/fetch-in-time";

export async function currentUser({ auth }: Pick<SupabaseClient, "auth">, longestWaitMs = LONGEST_SIGN_IN_CHECK_MS): Promise<User | null> {
  const { data, error } = await settleWithin(auth.getUser(), longestWaitMs);
  if (error && (isOutage(error) || isRateLimited(error))) throw new Error(`sign-in check failed: ${error.message}`);
  return data.user;
}
