import http from "node:http";
import type { AddressInfo } from "node:net";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it } from "vitest";
import { currentUser } from "@/lib/auth/current-user";
import { fetchForLearner, fetchRetriedOnce, fetchWithin } from "@/lib/supabase/fetch-in-time";

const SHORT_WAIT_MS = 200;
const LONG_ENOUGH_TO_NOTICE_MS = 3000;
type Answer = { status: number; body: object; type?: string; retryAfter?: number; delayMs?: number } | "never";
let answer: Answer;
let asked = 0;
const server = http.createServer((_, reply) => {
  asked++;
  if (answer === "never") return;
  const { status, body, type = "application/json", retryAfter, delayMs = 0 } = answer;
  setTimeout(() => reply.writeHead(status, { "content-type": type, ...(retryAfter ? { "retry-after": String(retryAfter) } : {}) }).end(JSON.stringify(body)), delayMs);
});
let address: string;
beforeAll(async () => {
  await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
  address = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => {
  server.closeAllConnections();
  server.close();
});

const learner = () =>
  createClient(address, "key", {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: fetchWithin(SHORT_WAIT_MS), headers: {} },
  });
const signInCheck = async () => {
  const supabase = learner();
  const check = supabase.auth.getUser.bind(supabase.auth);
  supabase.auth.getUser = () => check("a.token.here");
  return currentUser(supabase);
};

it("a learner whose token is refused is signed out", async () => {
  answer = { status: 403, body: { code: "bad_jwt", message: "invalid JWT" } };
  await expect(signInCheck()).resolves.toBeNull();
  await expect(currentUser(learner())).resolves.toBeNull();
});

it.each([500, 502, 503, 429])("a sign-in service that answers %i does not sign the learner out", async (status) => {
  answer = { status, body: { message: "down" } };
  await expect(signInCheck()).rejects.toThrow("sign-in check failed");
});

it("a service that never answers fails after the longest wait, and a read is not tried three more times", async () => {
  answer = "never";
  const started = Date.now();
  await expect(signInCheck()).rejects.toThrow("sign-in check failed");
  const { data, error } = await learner().from("lessons").select("id");
  expect(data).toBeNull();
  expect(error?.message).toContain("no answer within");
  expect(Date.now() - started).toBeLessThan(LONG_ENOUGH_TO_NOTICE_MS);
});

const encoded = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
const A_MINUTE_AGO = Math.floor(Date.now() / 1000) - 60;
const EXPIRED = {
  access_token: `${encoded({ alg: "HS256" })}.${encoded({ sub: "u", exp: A_MINUTE_AGO })}.c2ln`,
  refresh_token: "refresh",
  token_type: "bearer",
  expires_in: 3600,
  expires_at: A_MINUTE_AGO,
  user: { id: "u" },
};
const returningLearner = () => {
  const saved: { name: string; value: string }[] = [];
  const supabase = createServerClient(address, "key", {
    global: { fetch: fetchForLearner(SHORT_WAIT_MS) },
    cookies: { getAll: () => [{ name: "sb-127-auth-token", value: `base64-${encoded(EXPIRED)}` }], setAll: (list) => void saved.push(...list) },
  });
  return { saved, check: () => currentUser(supabase, SHORT_WAIT_MS) };
};
const html = "text/html";
const OUTAGES: Answer[] = [
  "never",
  { status: 503, body: {} },
  { status: 429, body: { error_code: "over_request_rate_limit" } },
  { status: 540, body: {}, type: html },
  { status: 408, body: {}, type: html },
  { status: 403, body: {}, type: html },
  { status: 401, body: { message: "Invalid API key" } },
  { status: 402, body: { message: "project paused" } },
  { status: 409, body: { error_code: "conflict", msg: "Too many concurrent token refresh requests" } },
  { status: 422, body: { error_code: "hook_timeout" } },
];

it.each(OUTAGES)("a learner whose session needs renewing during an outage waits briefly and keeps the session (%j)", async (outage) => {
  answer = outage;
  const { saved, check } = returningLearner();
  const started = Date.now();
  await expect(check()).rejects.toThrow();
  expect(Date.now() - started).toBeLessThan(LONG_ENOUGH_TO_NOTICE_MS);
  expect(saved).toEqual([]);
});

it("a renewal that is really refused signs the learner out", async () => {
  answer = { status: 400, body: { error_code: "refresh_token_not_found", msg: "Invalid Refresh Token" } };
  const { saved, check } = returningLearner();
  await expect(check()).resolves.toBeNull();
  expect(saved).toMatchObject([{ name: "sb-127-auth-token", value: "" }]);
});

it.each([401, 402, 404, 409])("a check that is answered %i without a reason about the session doesn't sign the learner out", async (status) => {
  answer = { status, body: { message: "Invalid API key" } };
  const supabase = createClient(address, "key", { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: fetchForLearner(SHORT_WAIT_MS) } });
  const check = supabase.auth.getUser.bind(supabase.auth);
  supabase.auth.getUser = () => check("a.token.here");
  await expect(currentUser(supabase)).rejects.toThrow("sign-in check failed");
});

const QUICK_FAULT_MS = 100;
const LONG_PAUSE_S = 30;
const readLesson = () => {
  asked = 0;
  return createClient(address, "key", { auth: { persistSession: false }, global: { fetch: fetchRetriedOnce(SHORT_WAIT_MS, QUICK_FAULT_MS) } }).from("lessons").select("id");
};

it("a read that fails quickly is tried once more, however long the database asks to wait", async () => {
  answer = { status: 503, body: { message: "no connection" }, retryAfter: LONG_PAUSE_S };
  const started = Date.now();
  expect((await readLesson()).error?.message).toBe("no connection");
  expect(asked).toBe(2);
  expect(Date.now() - started).toBeLessThan(LONG_ENOUGH_TO_NOTICE_MS);
});

it("a read that fails slowly is not tried again", async () => {
  answer = { status: 503, body: { message: "no connection" }, delayMs: QUICK_FAULT_MS + QUICK_FAULT_MS / 2 };
  expect((await readLesson()).error?.message).toBe("no connection");
  expect(asked).toBe(1);
});

it("a read answered on the second try succeeds", async () => {
  answer = { status: 503, body: { message: "starting" } };
  const read = readLesson().then((result) => result);
  setTimeout(() => { answer = { status: 200, body: [{ id: "l" }] }; }, QUICK_FAULT_MS);
  expect((await read).data).toEqual([{ id: "l" }]);
});
