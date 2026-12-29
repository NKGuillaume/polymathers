import "server-only";
import { parseIdentifier } from "@/lib/auth/identify";
import { adminClient } from "@/lib/supabase/admin";

const NO_SUCH_USER = "no-such-user@invalid.invalid";

export async function emailFor(identifier: string): Promise<string> {
  try {
    const id = parseIdentifier(identifier);
    if (id.kind === "email") return id.email;
    const { data } = await adminClient().schema("learn").rpc("email_for_username", { p_username: id.username });
    return typeof data === "string" && data ? data : NO_SUCH_USER;
  } catch {
    return NO_SUCH_USER;
  }
}
