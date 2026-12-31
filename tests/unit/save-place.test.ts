import { beforeEach, describe, expect, it, vi } from "vitest";
import { createServerClient } from "@supabase/ssr";

const TOKEN_SECONDS = 3600;
const MS_PER_SECOND = 1000;
const encoded = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
const expiresAt = Math.floor(Date.now() / MS_PER_SECOND) + TOKEN_SECONDS;
const session = `base64-${encoded({ access_token: `${encoded({ alg: "HS256", typ: "JWT" })}.${encoded({ sub: "u1", exp: expiresAt })}.c2ln`, refresh_token: "r", token_type: "bearer", expires_in: TOKEN_SECONDS, expires_at: expiresAt, user: { id: "u1" } })}`;
const browser = vi.hoisted(() => ({ cookies: [] as { name: string; value: string }[] }));
vi.mock("@/lib/supabase/server", () => ({
  serverClient: async () => createServerClient("http://auth.test", "anon", { cookies: { getAll: () => browser.cookies, setAll: () => {} } }),
}));
vi.mock("@/lib/supabase/admin", () => ({ adminClient: () => ({ schema: () => ({ from: () => ({}) }) }) }));

import { markSection } from "@/app/(app)/lesson/[slug]/actions";
import { furthestSection } from "@/lib/lesson-progress";
import { tryTwice } from "@/lib/retry";

const NO_WAIT_MS = 0;
let checksThatFail = 0;
beforeEach(() => {
  browser.cookies = [{ name: "sb-auth-auth-token", value: session }];
  vi.stubGlobal("fetch", async (url: string) => {
    const path = new URL(url).pathname;
    const answer = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    if (path.endsWith("/user")) return checksThatFail-- > 0 ? answer({ message: "upstream" }, 503) : answer({ id: "u1" });
    if (path.endsWith("/profiles")) return answer([{ user_id: "u1" }]);
    if (path.endsWith("/lessons")) return answer([{ id: "l", slug: "a", title: "A", position: 1, sections: [{ key: "s" }], pathways: {} }]);
    if (path.endsWith("/lesson_progress")) return answer([{ section_reached: "s" }]);
    throw new Error(url);
  });
});
const save = () => tryTwice(() => markSection("a", "s"), NO_WAIT_MS);

describe("saving a learner's place", () => {
  it("tries again when the sign-in check stumbles, and never calls that signed out", async () => {
    checksThatFail = 1;
    expect(await save()).toBe("saved");
    checksThatFail = 2;
    await expect(save()).rejects.toThrow("sign-in check failed");
  });
  it("says signed out when there is no session", async () => {
    browser.cookies = [];
    expect(await save()).toBe("signed_out");
  });
  it("keeps the furthest idea when a missed task from an earlier one comes back", () => {
    const ideas = ["one", "two", "three"];
    expect(furthestSection(ideas, "one", null)).toBe("one");
    expect(furthestSection(ideas, "three", "one")).toBe("three");
    expect(furthestSection(ideas, "one", "three")).toBe("three");
  });
});
