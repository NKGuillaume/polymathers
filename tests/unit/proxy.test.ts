/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const m = vi.hoisted(() => ({ user: null as any }));
vi.mock("@supabase/ssr", () => ({
  createServerClient: (_u: string, _k: string, opts: any) => ({
    auth: {
      getUser: async () => {
        opts.cookies.setAll([{ name: "sb-refreshed", value: "v", options: {} }], { "Cache-Control": "private, no-store" });
        return { data: { user: m.user } };
      },
    },
  }),
}));
import { proxy, APP_ROUTES, config } from "@/proxy";

describe("proxy", () => {
  it("signed-out (app) route redirects to /sign-in, keeping the refreshed cookie and no-store (I1)", async () => {
    m.user = null;
    const res = await proxy(new NextRequest("http://localhost/pathways/x"));
    expect(res.headers.get("location")).toBe("http://localhost/sign-in");
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(res.cookies.get("sb-refreshed")).toBeDefined();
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
