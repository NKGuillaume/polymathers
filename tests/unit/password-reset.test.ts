import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { fakeWaits, hurry } from "./hurry";
import { AuthSessionMissingError } from "@supabase/supabase-js";

const auth = vi.hoisted(() => ({
  isHuman: true,
  signInSteps: null as unknown,
  emailOfAda: "ada@example.test" as string | null,
  resetPasswordForEmail: vi.fn(),
  updateUser: vi.fn(),
  exchangeCodeForSession: vi.fn(),
}));
vi.mock("next/server", async (original) => ({ ...(await original<typeof import("next/server")>()), after: (task: () => unknown) => void task() }));
vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({
    auth: {
      getClaims: async () => ({ data: auth.signInSteps && { claims: { amr: auth.signInSteps } } }),
      resetPasswordForEmail: auth.resetPasswordForEmail,
      updateUser: auth.updateUser,
      exchangeCodeForSession: auth.exchangeCodeForSession,
    },
  }),
}));
vi.mock("@/lib/auth/turnstile", () => ({ verifyTurnstile: async () => auth.isHuman }));
vi.mock("@/lib/supabase/admin", () => ({
  adminClient: () => ({
    schema: () => ({
      rpc: async (_name: string, { p_username }: { p_username: string }) => ({ data: p_username === "ada" ? auth.emailOfAda : null }),
      from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: { username: "ada" } }) }) }) }),
    }),
  }),
}));

import { POST as forgotPassword } from "@/app/api/auth/forgot-password/route";
import { POST as newPassword } from "@/app/api/auth/new-password/route";
import { GET as callback } from "@/app/auth/callback/route";

const post = (path: string, body: object, origin = "http://localhost") =>
  new NextRequest(`http://localhost${path}`, { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json", origin } });
const askFor = (identifier: string) => hurry(forgotPassword(post("/api/auth/forgot-password", { identifier, turnstileToken: "x" })));
const save = (password: string, origin?: string) => newPassword(post("/api/auth/new-password", { password }, origin));

const MS_PER_SECOND = 1000;
const secondsAgo = (seconds: number) => Math.floor(Date.now() / MS_PER_SECOND) - seconds;

afterEach(() => void vi.useRealTimers());
beforeEach(() => {
  fakeWaits();
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  auth.isHuman = true;
  auth.signInSteps = [{ method: "recovery", timestamp: secondsAgo(60) }];
  auth.resetPasswordForEmail.mockResolvedValue({ error: null });
  auth.updateUser.mockResolvedValue({ error: null });
});

describe("asking for a reset link", () => {
  it("emails the account behind an email or a username, and comes back through the callback", async () => {
    await Promise.all([askFor("Ada@Example.test"), askFor("ada")]);
    const back = { redirectTo: "http://localhost/auth/callback" };
    expect(auth.resetPasswordForEmail.mock.calls).toEqual([["ada@example.test", back], ["ada@example.test", back]]);
  });
  it("gives the same answer whether or not the account exists, so nobody can fish for members", async () => {
    const known = await askFor("ada");
    const unknown = await askFor("nobody_here");
    auth.resetPasswordForEmail.mockResolvedValue({ error: { status: 429, code: "over_email_send_rate_limit" } });
    const askedTwice = await askFor("ada");
    for (const answer of [known, unknown, askedTwice]) {
      expect(answer.status).toBe(200);
      expect(await answer.json()).toEqual({ ok: true });
    }
  });
  it("stops robots, other websites and a flood of requests", async () => {
    auth.isHuman = false;
    expect((await askFor("ada")).status).toBe(400);
    expect((await forgotPassword(post("/api/auth/forgot-password", { identifier: "ada" }, "http://evil.com"))).status).toBe(403);
    expect(auth.resetPasswordForEmail).not.toHaveBeenCalled();
    auth.isHuman = true;
    auth.resetPasswordForEmail.mockResolvedValue({ error: { status: 429, code: "over_request_rate_limit" } });
    expect((await askFor("ada")).status).toBe(429);
  });
});

describe("the link in the email", () => {
  const open = async (redirectType: string | null) => {
    auth.exchangeCodeForSession.mockResolvedValue({ data: { user: { id: "u1" }, redirectType }, error: null });
    return (await callback(new NextRequest("http://localhost/auth/callback?code=c"))).headers.get("location");
  };
  it("opens the new password page only for a reset", async () => {
    expect(await open("recovery")).toBe("http://localhost/new-password");
    expect(await open(null)).toBe("http://localhost/pathways");
  });
});

describe("saving the new password", () => {
  it("saves it for the learner who opened the link", async () => {
    expect((await save("a-new-password")).status).toBe(200);
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "a-new-password" });
  });
  it("saves nothing from another website", async () => {
    expect((await save("a-new-password", "http://evil.com")).status).toBe(403);
    expect(auth.updateUser).not.toHaveBeenCalled();
  });
  it.each([
    ["nobody is signed in", () => null],
    ["they signed in with a password, so a stranger at an open laptop can't lock them out", () => [{ method: "password", timestamp: secondsAgo(60) }]],
    ["the link was opened over an hour ago", () => [{ method: "recovery", timestamp: secondsAgo(2 * 60 * 60) }]],
    ["the sign-in record is damaged", () => [null, "recovery", { method: "recovery", timestamp: "now" }]],
  ])("saves nothing when %s", async (_case, signInSteps) => {
    auth.signInSteps = signInSteps();
    const answer = await save("a-new-password");
    expect(answer.status).toBe(401);
    expect((await answer.json()).error).toBe("That link has run out. Ask for a new one.");
    expect(auth.updateUser).not.toHaveBeenCalled();
  });
  it("refuses a password past the longest the account service keeps, counting bytes", async () => {
    for (const tooLong of ["a".repeat(73), "é".repeat(37)]) expect((await save(tooLong)).status).toBe(400);
    expect(auth.updateUser).not.toHaveBeenCalled();
    expect((await save("a".repeat(72))).status).toBe(200);
  });
  it.each([
    [{ code: "same_password", message: "x" }, 400, "That's already your password. Choose a different one."],
    [{ code: "weak_password", message: "Password should be at least 8 characters." }, 400, "Password should be at least 8 characters."],
    [new AuthSessionMissingError(), 401, "That link has run out. Ask for a new one."],
    [{ code: "unexpected_failure", message: "database is down" }, 500, "Couldn't save your new password. Try again."],
  ])("says what to do about %j", async (error, status, message) => {
    auth.updateUser.mockResolvedValue({ error });
    const answer = await save("a-new-password");
    expect(answer.status).toBe(status);
    expect(await answer.json()).toEqual({ error: message });
  });
});
