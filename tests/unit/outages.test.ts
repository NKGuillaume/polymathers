import http from "node:http";
import type { AddressInfo } from "node:net";
import { createClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, expect, it } from "vitest";
import { currentUser } from "@/lib/auth/current-user";
import { fetchWithin } from "@/lib/supabase/fetch-in-time";

const SHORT_WAIT_MS = 200;
const LONG_ENOUGH_TO_NOTICE_MS = 3000;
let answer: { status: number; body: object } | "never";
const server = http.createServer((_, reply) => {
  if (answer === "never") return;
  reply.writeHead(answer.status, { "content-type": "application/json" }).end(JSON.stringify(answer.body));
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
