/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const m = vi.hoisted(() => ({ user: null as any, error: null as any }));
vi.mock("@supabase/ssr", () => ({
  createServerClient: (_u: string, _k: string, opts: any) => ({
    auth: {
      getUser: async () => {
        opts.cookies.setAll([{ name: "sb-refreshed", value: "v", options: {} }], { "Cache-Control": "private, no-store" });
        return { data: { user: m.user }, error: m.error };
      },
    },
  }),
}));
import { proxy, APP_ROUTES, config } from "@/proxy";

describe("proxy", () => {
  it("signed-out (app) route redirects to /sign-in, keeping the refreshed cookie and no-store (I1)", async () => {
    m.user = null;
    const res = await proxy(new NextRequest("http://localhost/pathways/x"));
    expect(res.headers.get("location")).toBe("http://localhost/sign-in?next=%2Fpathways%2Fx");
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(res.cookies.get("sb-refreshed")).toBeDefined();
  });
  it("does not send a learner to sign in when the sign-in service can't be reached", async () => {
    [m.user, m.error] = [null, { message: "fetch failed", status: 0 }];
    const res = await proxy(new NextRequest("http://localhost/today"));
    m.error = null;
    expect(res.headers.get("location")).toBeNull();
  });
  it("signed-out redirect remembers the whole address, query included", async () => {
    m.user = null;
    const res = await proxy(new NextRequest("http://localhost/concepts?view=mine&at=recursion"));
    const signIn = new URL(res.headers.get("location")!);
    expect(signIn.pathname).toBe("/sign-in");
    expect(signIn.searchParams.get("next")).toBe("/concepts?view=mine&at=recursion");
  });
  it("lets a signed-out server action through, so the action can answer that the learner is signed out", async () => {
    m.user = null;
    const answerSent = new NextRequest("http://localhost/lesson/a", { method: "POST", headers: { "next-action": "action-id" } });
    const res = await proxy(answerSent);
    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("cache-control")).toContain("no-store");
  });
  it("still redirects a signed-out page load that carries the server action header", async () => {
    m.user = null;
    const res = await proxy(new NextRequest("http://localhost/today", { headers: { "next-action": "action-id" } }));
    expect(res.headers.get("location")).toBe("http://localhost/sign-in?next=%2Ftoday");
  });
  it("still redirects a signed-out form post that is not a server action", async () => {
    m.user = null;
    const res = await proxy(new NextRequest("http://localhost/lesson/a", { method: "POST" }));
    expect(res.headers.get("location")).toBe("http://localhost/sign-in?next=%2Flesson%2Fa");
  });
  it("signed-in passes through with no-store", async () => {
    m.user = { id: "u" };
    const res = await proxy(new NextRequest("http://localhost/pathways"));
    expect(res.headers.get("location")).toBeNull();
    expect(res.headers.get("cache-control")).toContain("no-store");
  });
  it("only (app) routes are guarded", () => {
    for (const p of ["/today", "/pathways", "/lesson/a", "/lesson/a/recall", "/review", "/practice", "/assessments", "/concepts", "/library", "/you", "/welcome"]) expect(APP_ROUTES.test(p)).toBe(true);
    for (const p of ["/", "/sign-in", "/pathways-x", "/welcomes"]) expect(APP_ROUTES.test(p)).toBe(false);
  });
  it("matcher skips api/ and auth/ as whole segments only (R4)", () => {
    const re = new RegExp(`^${config.matcher[0]}$`);
    for (const p of ["/api/profile", "/auth/callback", "/api", "/_next/static/x.js", "/logo.png"]) expect(re.test(p), p).toBe(false);
    for (const p of ["/authors", "/apiary", "/pathways", "/"]) expect(re.test(p), p).toBe(true);
  });
});
