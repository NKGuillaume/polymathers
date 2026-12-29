import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isOutage, isRateLimited } from "@/lib/auth/http";

export async function currentUser({ auth }: Pick<SupabaseClient, "auth">): Promise<User | null> {
  const { data, error } = await auth.getUser();
  if (error && (isOutage(error) || isRateLimited(error))) throw new Error(`sign-in check failed: ${error.message}`);
  return data.user;
}
