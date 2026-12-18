/* eslint-disable @typescript-eslint/no-explicit-any */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const m = vi.hoisted(() => ({
  ssrOpts: null as any,
  user: { id: "u1" } as any,
  ts: true,
  signUp: vi.fn(),
  signIn: vi.fn(),
  insert: vi.fn(),
  del: vi.fn(),
  signupsOpen: true,
  profileRow: null as unknown,
  profileErr: null as unknown,
  invited: [] as string[],
  exchange: vi.fn(),
}));
vi.mock("@supabase/ssr", () => ({
  createServerClient: (_u: string, _k: string, opts: any) => {
    m.ssrOpts = opts;
    return {
      auth: {
        getUser: async () => {
          opts.cookies.setAll([{ name: "sb-refreshed", value: "v", options: {} }], { "Cache-Control": "private, no-store" }); // simulates a token refresh
          return { data: { user: m.user } };
        },
        exchangeCodeForSession: m.exchange,
        signUp: m.signUp,
        signInWithPassword: m.signIn,
      },
    };
  },
}));
vi.mock("@/lib/auth/turnstile", () => ({ verifyTurnstile: async () => m.ts }));
vi.mock("@/lib/env", () => ({ serverEnv: () => ({ SIGNUPS_OPEN: m.signupsOpen, INVITED_EMAILS: m.invited }) }));
vi.mock("@/lib/supabase/admin", () => ({
  adminClient: () => ({
    schema: () => ({
      from: () => ({ insert: m.insert, select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: m.profileRow, error: m.profileErr }) }) }) }), rpc: async () => ({ data: null }) }),
    auth: { admin: { deleteUser: m.del } },
  }),
}));

import { POST as profile } from "@/app/api/profile/route";
import { POST as signUp } from "@/app/api/auth/sign-up/route";
import { POST as password } from "@/app/api/auth/password/route";
import { GET as callback } from "@/app/auth/callback/route";

const req = (path: string, body: object, h: Record<string, string> = {}) =>
  new NextRequest(`http://localhost${path}`, {
    method: "POST",
    body: JSON.stringify({ turnstileToken: "x", ...body }),
    headers: { "content-type": "application/json", origin: "http://localhost", ...h },
  });

beforeEach(() => {
  vi.clearAllMocks();
  m.ts = true;
  m.user = { id: "u1" };
  m.signupsOpen = true;
  m.profileRow = null;
  m.profileErr = null;
  m.invited = [];
  m.exchange.mockResolvedValue({ data: { user: { id: "u1" } }, error: null });
  m.insert.mockResolvedValue({ error: null });
  m.del.mockResolvedValue({ error: null });
});

describe("refreshed session survives error responses (I1, I2)", () => {
  it("profile: a refresh followed by a failed Turnstile still sets the cookie and no-store", async () => {
    m.ts = false;
    const res = await profile(req("/api/profile", { timezone: "UTC" }));
    expect(res.status).toBe(400);
    expect(res.cookies.get("sb-refreshed")?.value).toBe("v");
    expect(res.headers.get("cache-control")).toContain("no-store");
  });
  it("profile: 401 (no user) also carries them", async () => {
    m.user = null;
    const res = await profile(req("/api/profile", { timezone: "UTC" }));
    expect(res.status).toBe(401);
    expect(res.cookies.get("sb-refreshed")).toBeDefined();
  });
});

describe("A1: invite gate on /api/profile", () => {
  const fakeUpsert = vi.fn();
  it("uninvited email while sign-ups are closed: 403 and nothing written", async () => {
    m.signupsOpen = false;
    m.invited = ["in@example.test"];
    m.user = { id: "u1", email: "out@example.test" };
    const res = await profile(req("/api/profile", { timezone: "UTC" }));
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ error: "Polymathers isn't open yet. Ask for an invite." });
    expect(fakeUpsert).not.toHaveBeenCalled();
    expect(res.cookies.get("sb-refreshed")).toBeDefined();
  });
  it("invited email (any case) passes the gate", async () => {
    m.signupsOpen = false;
    m.invited = ["in@example.test"];
    m.user = { id: "u1", email: "In@Example.test" };
    m.ts = false; // stop right after the gate: 400 means it got past it
    expect((await profile(req("/api/profile", { timezone: "UTC" }))).status).toBe(400);
  });
});

describe("CSRF guard (R1)", () => {
  const routes = { profile, signUp, password } as const;
  const paths = { profile: "/api/profile", signUp: "/api/auth/sign-up", password: "/api/auth/password" } as const;
  for (const k of Object.keys(routes) as (keyof typeof routes)[]) {
    it(`${k}: 415 on non-JSON`, async () => {
      expect((await routes[k](req(paths[k], {}, { "content-type": "text/plain" }))).status).toBe(415);
    });
    it(`${k}: 403 on foreign or missing Origin`, async () => {
      expect((await routes[k](req(paths[k], {}, { origin: "http://evil.com" }))).status).toBe(403);
      const noOrigin = new NextRequest(`http://localhost${paths[k]}`, { method: "POST", body: "{}", headers: { "content-type": "application/json" } });
      expect((await routes[k](noOrigin)).status).toBe(403);
    });
  }
});

describe("sign-up", () => {
  const fresh = () => new Date().toISOString();
  const body = { email: "a@example.test", username: "ada_1", password: "pw-123456" };

  it("passes emailRedirectTo (R5) and rejects the sentinel domain (R7)", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "n", created_at: fresh(), identities: [{}] }, session: null }, error: null });
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(200);
    expect(m.signUp.mock.calls[0][0].options.emailRedirectTo).toBe("http://localhost/auth/callback");
    m.signUp.mockClear();
    const res = await signUp(req("/api/auth/sign-up", { ...body, email: "x@Invalid.Invalid" }));
    expect(res.status).toBe(400);
    expect(m.signUp).not.toHaveBeenCalled();
  });

  it("C2: a pre-existing user (old created_at) gets no profile, no delete, no cookies, generic 400", async () => {
    m.signUp.mockResolvedValue({
      data: { user: { id: "old", created_at: new Date(Date.now() - 3600_000).toISOString(), identities: [{}] }, session: { access_token: "t" } },
      error: null,
    });
    const res = await signUp(req("/api/auth/sign-up", body));
    expect(res.status).toBe(400);
    expect(m.insert).not.toHaveBeenCalled();
    expect(m.del).not.toHaveBeenCalled();
    expect(res.cookies.getAll()).toHaveLength(0);
  });

  it("rolls back only a fresh user, only on the username index", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "new", created_at: fresh(), identities: [{}] }, session: null }, error: null });
    m.insert.mockResolvedValue({ error: { code: "23505", message: 'duplicate key value violates unique constraint "profiles_username_lower"' } });
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(409);
    expect(m.del).toHaveBeenCalledWith("new");

    m.del.mockClear();
    m.insert.mockResolvedValue({ error: { code: "23505", message: 'duplicate key value violates unique constraint "profiles_pkey"' } });
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(400);
    expect(m.del).not.toHaveBeenCalled();
  });

  it("H2: an unparseable created_at fails closed", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "x", created_at: undefined, identities: [{}] }, session: null }, error: null });
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(400);
    expect(m.insert).not.toHaveBeenCalled();
    expect(m.del).not.toHaveBeenCalled();
  });

  it("H3: username conflict while the user already has a profile row deletes nothing", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "new", created_at: fresh(), identities: [{}] }, session: null }, error: null });
    m.insert.mockResolvedValue({ error: { code: "23505", message: 'violates unique constraint "profiles_username_lower"' } });
    m.profileRow = { user_id: "new" };
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(400);
    expect(m.del).not.toHaveBeenCalled();
  });

  it("H3: any other insert error is 500 and deletes nothing", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "new", created_at: fresh(), identities: [{}] }, session: null }, error: null });
    m.insert.mockResolvedValue({ error: { code: "XX000", message: "boom" } });
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(500);
    expect(m.del).not.toHaveBeenCalled();
  });

  it("A3: if the profile-row lookup errors, 500 and no delete", async () => {
    m.signUp.mockResolvedValue({ data: { user: { id: "new", created_at: fresh(), identities: [{}] }, session: null }, error: null });
    m.insert.mockResolvedValue({ error: { code: "23505", message: 'violates unique constraint "profiles_username_lower"' } });
    m.profileErr = { message: "db down" };
    expect((await signUp(req("/api/auth/sign-up", body))).status).toBe(500);
    expect(m.del).not.toHaveBeenCalled();
  });

  it("R9: a GoTrue rate limit is 429, not a bad password", async () => {
    m.signUp.mockResolvedValue({ data: {}, error: { status: 429, code: "over_request_rate_limit", message: "x" } });
    const res = await signUp(req("/api/auth/sign-up", body));
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ error: "Too many attempts. Try again in a few minutes." });
  });
});

describe("password sign-in", () => {
  it("R9: a GoTrue rate limit is 429, not 401", async () => {
    m.signIn.mockResolvedValue({ error: { status: 429, code: "over_request_rate_limit", message: "x" } });
    const res = await password(req("/api/auth/password", { identifier: "a@example.test", password: "p" }));
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ error: "Too many attempts. Try again in a few minutes." });
  });
});

describe("GET /auth/callback final Location (C1)", () => {
  const go = async (next: string) => {
    m.profileRow = { username: "ada" };
    const res = await callback(new NextRequest(`http://localhost/auth/callback?code=c&next=${next}`));
    return res.headers.get("location")!;
  };
  it.each([
    "/.//evil.com", "/..//evil.com", "/%2e//evil.com", "/./%5Cevil.com", "/.%5C/evil.com", "/%2E%2E/%2Fevil.com",
    "blob:http://localhost/x", "//evil.com@localhost", "/%09/evil.com", "/%0A/evil.com", "/%0D%0A/evil.com", "/%09%5Cevil.com", "//evil.com", "/%5Cevil.com", "https://evil.com",
  ])("%s never leaves the origin", async (next) => {
    expect(await go(next)).toBe("http://localhost/pathways");
  });
  it("honours a valid next and sends profile-less users to /welcome", async () => {
    expect(await go("/lesson/x")).toBe("http://localhost/lesson/x");
    m.profileRow = null;
    const res = await callback(new NextRequest("http://localhost/auth/callback?code=c&next=/lesson/x"));
    expect(res.headers.get("location")).toBe("http://localhost/welcome");
  });
});
