import "server-only";
import { serverEnv } from "@/lib/env";

/** Cloudflare Turnstile siteverify. Fails closed: any error or timeout is a failure. */
export async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret: serverEnv().TURNSTILE_SECRET_KEY, response: token });
    if (ip) body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    return r.ok && (await r.json()).success === true;
  } catch {
    return false;
  }
}

export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || null;
