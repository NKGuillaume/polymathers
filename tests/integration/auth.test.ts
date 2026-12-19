import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { NextRequest, type NextResponse } from "next/server";
import { MIN_FAIL_MS, SIGN_UP_FRESH_MS } from "@/lib/auth/http";
import { localDb } from "./db";

// Cloudflare's documented Turnstile test secrets (always pass / always fail).
const PASS = "1x0000000000000000000000000000000AA";
const FAIL = "2x0000000000000000000000000000000AA";
const env = vi.hoisted(() => ({ SUPABASE_URL: "", SUPABASE_SERVICE_ROLE_KEY: "", TURNSTILE_SECRET_KEY: "", SIGNUPS_OPEN: false, INVITED_EMAILS: [] as string[] }));
vi.mock("@/lib/env", () => ({ serverEnv: () => env }));

import { POST as password } from "@/app/api/auth/password/route";
import { POST as signUp } from "@/app/api/auth/sign-up/route";
import { POST as profile } from "@/app/api/profile/route";
import { GET as callback } from "@/app/auth/callback/route";

const db = localDb();
const learn = db.schema("learn");
const PW = `pw-${randomUUID()}`;
const created: string[] = [];
const email = () => `t10_${randomUUID().slice(0, 8)}@example.test`;
const uname = () => `t10_${randomUUID().slice(0, 8)}`;
const post = (path: string, body: object, cookie = "") =>
  new NextRequest(`http://localhost${path}`, { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json", origin: "http://localhost", cookie } });
const cookieHeader = (res: NextResponse) => res.cookies.getAll().map((c) => `${c.name}=${c.value}`).join("; ");

async function makeUser(username?: string) {
  const e = email();
  const { data, error } = await db.auth.admin.createUser({ email: e, password: PW, email_confirm: true });
  if (error) throw error;
  created.push(data.user.id);
  env.INVITED_EMAILS.push(e);
  if (username) await learn.from("profiles").insert({ user_id: data.user.id, username });
  return { id: data.user.id, email: e };
}

beforeAll(() => {
  const out = execSync("npx supabase status -o env", { encoding: "utf8" });
  const get = (k: string) => new RegExp(`^${k}="?([^"\\n]+)"?`, "m").exec(out)![1];
  env.SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL = get("API_URL");
  env.SUPABASE_SERVICE_ROLE_KEY = get("SERVICE_ROLE_KEY");
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = get("ANON_KEY");
  env.TURNSTILE_SECRET_KEY = PASS;
});
afterAll(async () => {
  for (const id of created) await db.auth.admin.deleteUser(id); // cascades profiles
});

describe("POST /api/auth/password", () => {
  it("failing Turnstile gives 400 and no session, even with correct credentials", async () => {
    const u = await makeUser(uname());
    env.TURNSTILE_SECRET_KEY = FAIL;
    const res = await password(post("/api/auth/password", { identifier: u.email, password: PW, turnstileToken: "x" }));
    env.TURNSTILE_SECRET_KEY = PASS;
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Human check failed. Try again." });
    expect(res.cookies.getAll()).toHaveLength(0);
    expect((await db.auth.admin.getUserById(u.id)).data.user!.last_sign_in_at ?? null).toBeNull(); // no auth call was made
  });

  it("unknown username and wrong password return identical 401s", async () => {
    const u = uname();
    await makeUser(u);
    const started = Date.now();
    const wrong = await password(post("/api/auth/password", { identifier: u, password: "nope-nope", turnstileToken: "x" }));
    const unknown = await password(post("/api/auth/password", { identifier: uname(), password: "nope-nope", turnstileToken: "x" }));
    expect(Date.now() - started).toBeGreaterThanOrEqual(MIN_FAIL_MS);
    expect(wrong.status).toBe(401);
    expect(unknown.status).toBe(401);
    expect(await unknown.json()).toEqual(await wrong.json());
    const t1 = Date.now();
    await password(post("/api/auth/password", { identifier: uname(), password: "nope-nope", turnstileToken: "x" }));
    expect(Date.now() - t1).toBeGreaterThanOrEqual(MIN_FAIL_MS);
  });

  it("signs in by email and by username", async () => {
    const un = uname();
    const u = await makeUser(un);
    for (const identifier of [u.email, un.toUpperCase()]) {
      const res = await password(post("/api/auth/password", { identifier, password: PW, turnstileToken: "x" }));
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
      expect(res.cookies.getAll().length).toBeGreaterThan(0);
    }
  });
});

describe("POST /api/auth/sign-up", () => {
  it("404 unless SIGNUPS_OPEN", async () => {
    env.SIGNUPS_OPEN = false;
    expect((await signUp(post("/api/auth/sign-up", { email: email(), username: uname(), password: PW, turnstileToken: "x" }))).status).toBe(404);
  });

  it("creates user + profile; duplicate username is 409 and leaves no orphan; duplicate email is 400", async () => {
    env.SIGNUPS_OPEN = true;
    try {
      const un = uname();
      const e = email();
      const ok = await signUp(post("/api/auth/sign-up", { email: e, username: un.toUpperCase(), password: PW, turnstileToken: "x" }));
      const { data: users } = await db.auth.admin.listUsers({ perPage: 1000 });
      const mine = users.users.find((x) => x.email === e);
      if (mine) created.push(mine.id); // before any assertion, so a failure can't leak the user
      expect(ok.status).toBe(200);
      const body = await ok.json();
      expect(body.ok).toBe(true);
      expect(typeof body.needsConfirmation).toBe("boolean");
      const { data: p } = await learn.from("profiles").select("username, verified_human, timezone").eq("user_id", mine!.id).single();
      expect(p).toEqual({ username: un, verified_human: true, timezone: "UTC" });

      const e2 = email();
      const dup = await signUp(post("/api/auth/sign-up", { email: e2, username: un, password: PW, turnstileToken: "x" }));
      expect(dup.status).toBe(409);
      expect(await dup.json()).toEqual({ error: "That username is taken." });
      const after = await db.auth.admin.listUsers({ perPage: 1000 });
      expect(after.data.users.find((x) => x.email === e2)).toBeUndefined();

      const again = await signUp(post("/api/auth/sign-up", { email: e, username: uname(), password: PW, turnstileToken: "x" }));
      expect(again.status).toBe(400);
      expect(await again.json()).toEqual({ error: "Couldn't create that account. If you already have one, sign in." });
    } finally {
      env.SIGNUPS_OPEN = false;
    }
  });
});

describe("sign-up never touches a user it did not create (C2)", () => {
  const signUpOpen = async (body: object) => {
    env.SIGNUPS_OPEN = true;
    try {
      return await signUp(post("/api/auth/sign-up", { password: PW, turnstileToken: "x", ...body }));
    } finally {
      env.SIGNUPS_OPEN = false;
    }
  };
  const exists = async (id: string) => !!(await db.auth.admin.getUserById(id)).data.user;
  const unconfirmed = async () => {
    const e = email();
    const { data, error } = await db.auth.admin.createUser({ email: e, password: PW, email_confirm: false });
    if (error) throw error;
    created.push(data.user.id);
    return { id: data.user.id, email: e };
  };
  let vB: Awaited<ReturnType<typeof unconfirmed>>, vC: typeof vB, vB2: typeof vB;
  beforeAll(async () => {
    [vB, vC, vB2] = [await unconfirmed(), await unconfirmed(), await unconfirmed()];
    await new Promise((r) => setTimeout(r, SIGN_UP_FRESH_MS + 500)); // victims must predate the window
  });
  const generic = { error: "Couldn't create that account. If you already have one, sign in." };

  it("B: unconfirmed victim + taken username -> 400, victim survives", async () => {
    const taken = uname();
    await makeUser(taken);
    const v = vB;
    const res = await signUpOpen({ email: v.email, username: taken });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual(generic);
    expect(await exists(v.id)).toBe(true);
  });

  it("C: re-submitting before confirming (profile already exists) -> 400, user survives", async () => {
    const v = vC;
    await learn.from("profiles").insert({ user_id: v.id, username: uname() });
    const res = await signUpOpen({ email: v.email, username: uname() });
    expect(res.status).toBe(400);
    expect(await exists(v.id)).toBe(true);
  });

  it("b2: unconfirmed victim + free username -> no profile attached, no cookies", async () => {
    const v = vB2;
    const res = await signUpOpen({ email: v.email, username: uname() });
    expect(res.status).toBe(400);
    expect(res.cookies.getAll()).toHaveLength(0);
    expect(await exists(v.id)).toBe(true);
    const { data } = await learn.from("profiles").select("user_id").eq("user_id", v.id);
    expect(data).toEqual([]);
  });
});

describe("POST /api/profile", () => {
  it("401 when signed out", async () => {
    expect((await profile(post("/api/profile", { timezone: "UTC", turnstileToken: "x" }))).status).toBe(401);
  });

  it("creates the profile with verified_human, limits zone changes, rejects bad zones", async () => {
    const u = await makeUser();
    const signedIn = await password(post("/api/auth/password", { identifier: u.email, password: PW, turnstileToken: "x" }));
    const cookie = cookieHeader(signedIn as NextResponse);
    const un = uname();

    env.TURNSTILE_SECRET_KEY = FAIL;
    expect((await profile(post("/api/profile", { username: un, timezone: "UTC", turnstileToken: "x" }, cookie))).status).toBe(400);
    env.TURNSTILE_SECRET_KEY = PASS;

    const ok = await profile(post("/api/profile", { username: un, timezone: "Europe/London", verified_human: false, turnstileToken: "x" }, cookie));
    expect(ok.status).toBe(200);
    const { data } = await learn.from("profiles").select("username, timezone, verified_human").eq("user_id", u.id).single();
    expect(data).toEqual({ username: un, timezone: "Europe/London", verified_human: true });

    const soon = await profile(post("/api/profile", { timezone: "Asia/Tokyo", turnstileToken: "x" }, cookie));
    expect(soon.status).toBe(200); // first real change after the free insert stamp
    const tooSoon = await profile(post("/api/profile", { timezone: "America/New_York", turnstileToken: "x" }, cookie));
    expect(tooSoon.status).toBe(429);
    expect(await tooSoon.json()).toEqual({ error: "You can change your time zone once a day." });

    const bad = await profile(post("/api/profile", { timezone: "Mars/Base", turnstileToken: "x" }, cookie));
    expect(bad.status).toBe(400);
    expect(await bad.json()).toEqual({ error: "We don't recognise that time zone." });
  });

  it("A1: uninvited user is 403 with no profile row while sign-ups are closed; open sign-ups ignore the list", async () => {
    const u = await makeUser();
    env.INVITED_EMAILS.splice(0); // nobody invited
    const cookie = cookieHeader((await password(post("/api/auth/password", { identifier: u.email, password: PW, turnstileToken: "x" }))) as NextResponse);
    const res = await profile(post("/api/profile", { username: uname(), timezone: "UTC", turnstileToken: "x" }, cookie));
    expect(res.status).toBe(403);
    const { data } = await learn.from("profiles").select("user_id").eq("user_id", u.id);
    expect(data).toEqual([]);
    env.SIGNUPS_OPEN = true;
    try {
      expect((await profile(post("/api/profile", { username: uname(), timezone: "UTC", turnstileToken: "x" }, cookie))).status).toBe(200);
    } finally {
      env.SIGNUPS_OPEN = false;
    }
    const { data: p } = await learn.from("profiles").select("verified_human").eq("user_id", u.id).single();
    expect(p).toEqual({ verified_human: true });
  });

  it("taken username is 409", async () => {
    const taken = uname();
    await makeUser(taken);
    const u = await makeUser();
    const cookie = cookieHeader((await password(post("/api/auth/password", { identifier: u.email, password: PW, turnstileToken: "x" }))) as NextResponse);
    const res = await profile(post("/api/profile", { username: taken, timezone: "UTC", turnstileToken: "x" }, cookie));
    expect(res.status).toBe(409);
  });
});

describe("GET /auth/callback", () => {
  it("redirects to /sign-in?error=callback on a bad code", async () => {
    const res = await callback(new NextRequest("http://localhost/auth/callback?code=bogus&next=https://evil.com"));
    expect(res.headers.get("location")).toBe("http://localhost/sign-in?error=callback");
  });
  it("redirects to /sign-in?error=callback with no code", async () => {
    const res = await callback(new NextRequest("http://localhost/auth/callback"));
    expect(res.headers.get("location")).toBe("http://localhost/sign-in?error=callback");
  });
});
