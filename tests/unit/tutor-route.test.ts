/* eslint-disable @typescript-eslint/no-explicit-any */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const SRC = "11111111-1111-4111-8111-111111111111";
const OTHER = "22222222-2222-4222-8222-222222222222";
const THREAD = "33333333-3333-4333-8333-333333333333";

const m = vi.hoisted(() => ({
  pending: null as Promise<unknown> | null,
  source: null as any,
  thread: null as any,
  chunks: [] as any[],
  inserts: [] as { table: string; row: any }[],
  rpc: vi.fn(),
  take: vi.fn(),
  spend: vi.fn(),
  embed: vi.fn(),
  deltas: [] as string[],
  usage: null as any,
}));

vi.mock("next/server", async (orig) => ({ ...(await orig<typeof import("next/server")>()), after: (fn: () => Promise<unknown>) => void (m.pending = fn()) }));
vi.mock("@/lib/env", () => ({ serverEnv: () => ({ AI_FAKE: false, EMBED_MODEL: "text-embedding-3-small", TUTOR_MODEL: "gpt-4o-mini" }) }));
vi.mock("@/lib/supabase/route", () => ({
  routeClient: () => ({ supabase: { auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) } }, withCookies: (r: unknown) => r }),
}));
vi.mock("@/lib/lesson", () => ({
  visibleLesson: async (_s: unknown, _u: string, slug: string) =>
    slug === "sums"
      ? { lesson: { id: "l1", sections: [{ key: "sequence", markdown: "A sequence." }] }, pathway: { id: "p1", subject_id: "s1", source_id: SRC } }
      : null,
}));
vi.mock("@/lib/ai/usage", () => ({ takeAiCall: m.take, recordSpend: m.spend }));
vi.mock("@/lib/ai/provider", () => ({
  aiProvider: () => ({
    embed: m.embed,
    tutorStream: (i: any) => {
      m.usage = { instructions: i.instructions, input: i.input };
      async function* gen() {
        for (const d of m.deltas) {
          if (i.signal?.aborted) return;
          yield d;
          await new Promise((r) => setTimeout(r, 5));
        }
      }
      // like the SDK: usage only arrives on a finished response
      let done!: (u: unknown) => void;
      let fail!: (e: unknown) => void;
      const usage = new Promise((res, rej) => ((done = res), (fail = rej)));
      async function* wrapped() {
        yield* gen();
        if (i.signal?.aborted) fail(new Error("no usage"));
        else done({ model: "gpt-4o-mini", inputTokens: 100, outputTokens: 20 });
      }
      return { stream: wrapped(), usage };
    },
  }),
}));
vi.mock("@/lib/supabase/admin", () => ({
  adminClient: () => ({
    schema: () => ({
      rpc: m.rpc,
      from: (table: string) => {
        const q: any = {
          select: () => q,
          eq: () => q,
          insert: (row: any) => (m.inserts.push({ table, row }), q),
          maybeSingle: async () => ({ data: table === "sources" ? m.source : m.thread, error: null }),
          single: async () => ({ data: { id: "t-new" }, error: null }),
          then: (res: (v: unknown) => void) => res({ error: null }),
        };
        return q;
      },
    }),
  }),
}));

import { POST } from "@/app/api/tutor/route";

const req = (body: object) =>
  new NextRequest("http://localhost/api/tutor", {
    method: "POST",
    body: JSON.stringify({ lessonSlug: "sums", sectionKey: "sequence", mode: "lesson", message: "Why?", ...body }),
    headers: { "content-type": "application/json", origin: "http://localhost" },
  });
const events = async (res: Response) => (await res.text()).split("\n").filter(Boolean).map((l) => JSON.parse(l));

beforeEach(() => {
  vi.clearAllMocks();
  m.pending = null;
  m.inserts = [];
  m.thread = null;
  m.source = { title: "Open Algebra", url: "https://example.org/book", ai_allowed: true };
  m.take.mockResolvedValue("ok");
  m.spend.mockResolvedValue(undefined);
  m.embed.mockResolvedValue([[0.1]]);
  m.chunks = [
    { id: "c-other", source_id: OTHER, locator: "X 1", text: "another book" },
    { id: "c-1", source_id: SRC, locator: "Ch 1 §1.1", text: "ordered list" },
  ];
  m.rpc.mockImplementation(async () => ({ data: m.chunks, error: null }));
  m.deltas = ["An ordered [[chu", "nk:c-1]] list [[chunk:c-other]][[chunk:", "made-up]]."];
});

describe("POST /api/tutor", () => {
  it("refuses a source without ai_allowed before taking a slot or embedding anything", async () => {
    m.source = { ...m.source, ai_allowed: false };
    expect(await events(await POST(req({})))).toEqual([{ type: "error", code: "source_not_ai_allowed" }]);
    expect(m.take).not.toHaveBeenCalled();
    expect(m.embed).not.toHaveBeenCalled();
  });

  it("passes a gate through as an error event, without embedding", async () => {
    m.take.mockResolvedValue("user_limit");
    expect(await events(await POST(req({})))).toEqual([{ type: "error", code: "user_limit" }]);
    expect(m.take).toHaveBeenCalledWith("u1", "tutor");
    expect(m.embed).not.toHaveBeenCalled();
  });

  it("rejects bad input, other lessons and someone else's thread", async () => {
    expect((await POST(req({ message: "   " }))).status).toBe(400);
    expect((await POST(req({ message: "x".repeat(2001) }))).status).toBe(400);
    expect((await POST(req({ selection: "x".repeat(1001) }))).status).toBe(400);
    expect((await POST(req({ mode: "evil" }))).status).toBe(400);
    expect((await POST(req({ lessonSlug: "nope" }))).status).toBe(404);
    expect((await POST(req({ sectionKey: "nope" }))).status).toBe(404);
    expect((await POST(req({ threadId: THREAD }))).status).toBe(404); // the lookup is bound to the session user: no row
    expect(m.take).not.toHaveBeenCalled();
  });

  it("streams stripped text, cites only retrieved chunks from this book, records spend and saves the thread", async () => {
    const res = await POST(req({ message: "  Why?  " }));
    const ev = await events(res);
    await m.pending;
    const text = ev.filter((e) => e.type === "delta").map((e) => e.text).join("");
    expect(text).toBe("An ordered  list .");
    expect(ev.at(-2)).toEqual({ type: "citations", items: [{ chunkId: "c-1", title: "Open Algebra", locator: "Ch 1 §1.1", url: "https://example.org/book" }] });
    expect(ev.at(-1)).toEqual({ type: "done", threadId: "t-new" });
    // the other book's chunk is never sent to the model
    expect(m.usage.input).toContain('<chunk id="c-1"');
    expect(m.usage.input).not.toContain("c-other");
    expect(m.rpc).toHaveBeenCalledWith("match_chunks", expect.objectContaining({ p_subject: "s1" }));
    expect(m.spend).toHaveBeenCalledTimes(2); // the embedding and the answer
    // the embedding takes no slot of its own; the answer settles the tutor reservation
    expect(m.spend).toHaveBeenNthCalledWith(1, "u1", expect.objectContaining({ model: "text-embedding-3-small" }), undefined);
    expect(m.spend).toHaveBeenNthCalledWith(2, "u1", { model: "gpt-4o-mini", inputTokens: 100, outputTokens: 20 }, "tutor");
    expect(m.inserts.map((i) => [i.table, i.row.role ?? null])).toEqual([["tutor_threads", null], ["tutor_messages", "user"], ["tutor_messages", "assistant"]]);
    expect(m.inserts[1].row.content).toBe("Why?");
    expect(m.inserts[2].row).toMatchObject({ content: "An ordered  list .", citations: ["c-1"] });
  });

  it("on Stop still records spend and saves the partial answer marked stopped", async () => {
    m.deltas = ["one ", "two ", "three ", "four ", "five "];
    const res = await POST(req({}));
    const reader = res.body!.getReader();
    await reader.read();
    await reader.cancel();
    await m.pending;
    expect(m.spend).toHaveBeenCalledTimes(2);
    const answer = m.inserts.find((i) => i.table === "tutor_messages" && i.row.role !== "user")!.row;
    expect(answer.role).toBe("assistant_stopped");
    expect(answer.content.length).toBeGreaterThan(0);
    expect(answer.content).not.toContain("five");
  });

  it("bills a stopped stream's output at the max_output_tokens ceiling, not the visible text", async () => {
    m.deltas = ["x", "y", "z", "w"];
    const reader = (await POST(req({}))).body!.getReader();
    await reader.read();
    await reader.cancel();
    await m.pending;
    // reasoning tokens and text generated before the abort reached OpenAI are billed too: overcount on purpose
    expect(m.spend).toHaveBeenLastCalledWith("u1", expect.objectContaining({ model: "gpt-4o-mini", outputTokens: 1200 }), "tutor");
  });

  it("releases the reservation when the call fails before the model is reached", async () => {
    m.embed.mockRejectedValue(new Error("embed down"));
    const ev = await events(await POST(req({})));
    await m.pending;
    expect(ev.at(-1)).toEqual({ type: "error", code: "error" });
    expect(m.spend).toHaveBeenCalledTimes(1);
    expect(m.spend).toHaveBeenCalledWith("u1", expect.objectContaining({ inputTokens: 0, outputTokens: 0 }), "tutor");
  });
});
