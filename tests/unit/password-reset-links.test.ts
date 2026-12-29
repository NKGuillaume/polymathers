import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest, type NextResponse } from "next/server";
import { fakeWaits, hurry } from "./hurry";

vi.mock("next/server", async (original) => ({ ...(await original<typeof import("next/server")>()), after: (task: () => unknown) => void task() }));
vi.mock("@/lib/auth/turnstile", () => ({ verifyTurnstile: async () => true }));
vi.mock("@/lib/supabase/admin", () => ({
  adminClient: () => ({ schema: () => ({ from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { username: "ada" } }) }) }) }) }) }),
}));
process.env.NEXT_PUBLIC_SUPABASE_URL = "http://auth.test";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon";

import { POST as forgotPassword } from "@/app/api/auth/forgot-password/route";
import { POST as newPassword } from "@/app/api/auth/new-password/route";
import { GET as callback } from "@/app/auth/callback/route";

const MEMBER = "ada@example.test";
const STRANGER = "nobody@example.test";
const EMAIL_GAP_MS = 60_000;
const TOKEN_SECONDS = 3600;
const MS_PER_SECOND = 1000;
const nowSeconds = () => Math.floor(Date.now() / MS_PER_SECOND);
const encoded = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
const keys = generateKeyPairSync("ec", { namedCurve: "P-256" });
const accessToken = () => {
  const signed = `${encoded({ alg: "ES256", kid: "k", typ: "JWT" })}.${encoded({ sub: "u1", exp: nowSeconds() + TOKEN_SECONDS, amr: [{ method: "recovery", timestamp: nowSeconds() }] })}`;
  return `${signed}.${sign("sha256", Buffer.from(signed), { key: keys.privateKey, dsaEncoding: "ieee-p1363" }).toString("base64url")}`;
};
const answer = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "x-supabase-api-version": "2024-01-01" } });

const accounts = { lastSentAt: 0, challenges: [] as string[], mailDelayMs: 0, isDown: false, isSessionEnded: false };
afterEach(() => void vi.useRealTimers());
beforeEach(() => {
  fakeWaits();
  Object.assign(accounts, { lastSentAt: 0, challenges: [], mailDelayMs: 0, isDown: false, isSessionEnded: false });
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    const path = new URL(url).pathname;
    const sent = init?.body ? JSON.parse(init.body as string) : {};
    if (accounts.isDown) throw new TypeError("fetch failed");
    if (path.endsWith("/recover")) {
      if (sent.email !== MEMBER) return answer({});
      if (Date.now() - accounts.lastSentAt < EMAIL_GAP_MS) return answer({ code: "over_email_send_rate_limit", message: "wait" }, 429);
      await new Promise((resolve) => setTimeout(resolve, accounts.mailDelayMs));
      accounts.lastSentAt = Date.now();
      accounts.challenges.push(sent.code_challenge);
      return answer({});
    }
    if (path.endsWith("/token")) {
      const isRightSecret = createHash("sha256").update(sent.code_verifier).digest("base64url") === accounts.challenges[Number(sent.auth_code)];
      if (!isRightSecret) return answer({ code: "bad_code_verifier", message: "wrong secret" }, 400);
      return answer({ access_token: accessToken(), refresh_token: "r", token_type: "bearer", expires_in: TOKEN_SECONDS, expires_at: nowSeconds() + TOKEN_SECONDS, user: { id: "u1", email: MEMBER } });
    }
    if (path.endsWith("/jwks.json")) return answer({ keys: [{ ...keys.publicKey.export({ format: "jwk" }), kid: "k", alg: "ES256", key_ops: ["verify"] }] });
    if (path.endsWith("/user")) return accounts.isSessionEnded ? answer({ code: "session_not_found", message: "gone" }, 403) : answer({ id: "u1", email: MEMBER });
    throw new Error(`unexpected ${url}`);
  });
});

type Cookies = Map<string, string>;
const request = (cookies: Cookies, path: string, body?: object) =>
  new NextRequest(`http://localhost${path}`, {
    method: body ? "POST" : "GET",
    body: body && JSON.stringify(body),
    headers: { "content-type": "application/json", origin: "http://localhost", cookie: [...cookies].map(([name, value]) => `${name}=${value}`).join("; ") },
  });
const keepCookies = (cookies: Cookies, response: NextResponse) => {
  for (const { name, value, maxAge } of response.cookies.getAll()) if (maxAge === 0 || !value) cookies.delete(name); else cookies.set(name, value);
  return response;
};
const ask = async (cookies: Cookies, identifier: string) => keepCookies(cookies, await hurry(forgotPassword(request(cookies, "/api/auth/forgot-password", { identifier, turnstileToken: "t" }))));
const openFirstLink = async (cookies: Cookies) => keepCookies(cookies, await callback(request(cookies, "/auth/callback?code=0"))).headers.get("location");

describe("a reset link that was already emailed", () => {
  it.each([["once", []], ["twice within a minute", [MEMBER]], ["again with a mistyped address", ["adda@example.test"]], ["four more times", [MEMBER, STRANGER, MEMBER, STRANGER]]])("still opens when the learner asked %s", async (_case, later) => {
    const cookies: Cookies = new Map();
    for (const identifier of [MEMBER, ...later]) await ask(cookies, identifier);
    expect(await openFirstLink(cookies)).toBe("http://localhost/new-password");
  });
  it("never opens in another browser", async () => {
    const [asker, thief]: Cookies[] = [new Map(), new Map()];
    await ask(asker, MEMBER);
    await ask(thief, STRANGER);
    expect(await openFirstLink(thief)).toBe("http://localhost/sign-in?error=callback");
  });
});

describe("what the reply gives away", () => {
  it("takes the same time for a member and a stranger, however slow the mail is", async () => {
    accounts.mailDelayMs = 2500;
    const timed = async (identifier: string) => {
      const start = Date.now();
      await ask(new Map(), identifier);
      return Date.now() - start;
    };
    const [member, stranger] = [await timed(MEMBER), await timed(STRANGER)];
    expect(Math.abs(member - stranger)).toBeLessThan(300);
  });
  it("admits it when no email could be sent to anyone", async () => {
    accounts.isDown = true;
    const [member, stranger] = [await ask(new Map(), MEMBER), await ask(new Map(), STRANGER)];
    for (const reply of [member, stranger]) {
      expect(reply.status).toBe(503);
      expect(await reply.json()).toEqual({ error: "Couldn't send the link. Try again." });
    }
  });
});

it("asks for a new link when the learner was signed out elsewhere before saving", async () => {
  const cookies: Cookies = new Map();
  await ask(cookies, MEMBER);
  await openFirstLink(cookies);
  accounts.isSessionEnded = true;
  const reply = await newPassword(request(cookies, "/api/auth/new-password", { password: "a-new-password" }));
  expect(reply.status).toBe(401);
  expect(await reply.json()).toEqual({ error: "That link has run out. Ask for a new one." });
});
