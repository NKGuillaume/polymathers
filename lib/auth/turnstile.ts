import "server-only";
import { serverEnv } from "@/lib/env";

/** Cloudflare Turnstile siteverify. Fails closed: any error or timeout is a failure. remoteip is deliberately not sent (privacy). */
export async function verifyTurnstile(token: string): Promise<boolean> {
  if (!token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: serverEnv().TURNSTILE_SECRET_KEY, response: token }),
      signal: AbortSignal.timeout(5000),
    });
    return r.ok && (await r.json()).success === true;
  } catch {
    return false;
  }
}
