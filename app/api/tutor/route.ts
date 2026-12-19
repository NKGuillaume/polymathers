import { after, NextResponse, type NextRequest } from "next/server";
import { aiProvider, type Usage } from "@/lib/ai/provider";
import { buildTutorContext, estimateUsage, filterCitations, markerStripper, TUTOR_MAX_OUTPUT_TOKENS, type TutorEvent } from "@/lib/ai/tutor";
import { recordSpend, takeAiCall } from "@/lib/ai/usage";
import { fail, guardPost, readBody, str } from "@/lib/auth/http";
import { serverEnv } from "@/lib/env";
import { visibleLesson } from "@/lib/lesson";
import { adminClient } from "@/lib/supabase/admin";
import { routeClient } from "@/lib/supabase/route";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MESSAGE_MAX = 2000;
const SELECTION_MAX = 1000;

type Chunk = { id: string; source_id: string; locator: string; text: string };
const NDJSON = { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" };
const line = (e: TutorEvent) => new TextEncoder().encode(JSON.stringify(e) + "\n");

/** Streams a tutor answer as NDJSON. Persists the thread and messages, and records spend, even when the client stops. */
export async function POST(req: NextRequest) {
  const rejected = guardPost(req);
  if (rejected) return rejected;
  const { supabase, withCookies } = routeClient(req);
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return withCookies(fail("Sign in first.", 401));
  const user = auth.user.id;

  const b = await readBody(req);
  const slug = str(b.lessonSlug);
  const message = str(b.message).trim();
  const selection = str(b.selection).trim();
  const mode = b.mode === "lesson" || b.mode === "socratic" ? b.mode : null;
  const threadId = b.threadId == null ? null : str(b.threadId);
  if (!message || message.length > MESSAGE_MAX || selection.length > SELECTION_MAX || !mode || slug.length > 200 || (threadId !== null && !UUID.test(threadId)))
    return withCookies(fail("Bad request.", 400));

  const db = adminClient().schema("learn");
  let source: { title: string; url: string | null; ai_allowed: boolean } | null = null;
  try {
    const found = await visibleLesson(supabase, user, slug);
    const section = found?.lesson.sections.find((s) => s.key === str(b.sectionKey));
    if (!found || !section) return withCookies(fail("Not found.", 404));
    if (threadId) {
      // someone else's thread (or another lesson's) is not found, never readable
      const { data, error } = await db.from("tutor_threads").select("id").eq("id", threadId).eq("user_id", user).eq("lesson_id", found.lesson.id).maybeSingle();
      if (error) throw new Error(`thread lookup failed: ${error.message}`);
      if (!data) return withCookies(fail("Not found.", 404));
    }
    if (found.pathway.source_id) {
      const { data, error } = await db.from("sources").select("title, url, ai_allowed").eq("id", found.pathway.source_id).maybeSingle();
      if (error) throw new Error(`source lookup failed: ${error.message}`);
      source = data;
    }
    // no permission from the book: no slot taken, nothing embedded, nothing sent
    if (source?.ai_allowed !== true) return withCookies(new NextResponse(line({ type: "error", code: "source_not_ai_allowed" }), { headers: NDJSON }));
    const gate = await takeAiCall(user, "tutor");
    if (gate !== "ok") return withCookies(new NextResponse(line({ type: "error", code: gate }), { headers: NDJSON }));
    return withCookies(stream({ req, user, mode, message, selection, threadId, lesson: found.lesson.id, section: section.markdown, pathway: found.pathway, source }));
  } catch (e) {
    console.error("tutor:", e);
    return withCookies(fail("Something went wrong. Try again.", 500));
  }
}

function stream(a: {
  req: NextRequest;
  user: string;
  mode: "lesson" | "socratic";
  message: string;
  selection: string;
  threadId: string | null;
  lesson: string;
  section: string;
  pathway: { subject_id: string; source_id: string | null };
  source: { title: string; url: string | null; ai_allowed: boolean };
}) {
  const env = serverEnv();
  const db = adminClient().schema("learn");
  const ai = aiProvider();
  const ac = new AbortController(); // Stop: the client cancels the body
  a.req.signal.addEventListener("abort", () => ac.abort());
  let ctrl!: ReadableStreamDefaultController<Uint8Array>;
  let open = true;
  const send = (e: TutorEvent) => {
    if (!open) return;
    try {
      ctrl.enqueue(line(e));
    } catch {
      open = false;
    }
  };
  const body = new ReadableStream<Uint8Array>({
    start: (c) => void (ctrl = c),
    cancel: () => {
      open = false;
      ac.abort();
    },
  });
  let settled = false; // the tutor slot's reservation is released exactly once, by the answer's spend or in finally
  const spend = (u: Usage, settles = false) => {
    if (settles) settled = true;
    return recordSpend(a.user, u, settles ? "tutor" : undefined).catch((e) => console.error("tutor: recordSpend failed", e));
  };

  const run = (async () => {
    try {
      const query = a.selection ? `${a.selection}\n\n${a.message}` : a.message;
      const [vector] = await ai.embed([query]);
      await spend(estimateUsage(env.AI_FAKE ? "fake" : env.EMBED_MODEL, query.length, 0));
      const { data: rows, error } = await db.rpc("match_chunks", { p_embedding: JSON.stringify(vector), p_subject: a.pathway.subject_id, p_k: 12 });
      if (error) throw new Error(`match_chunks failed: ${error.message}`);
      // match_chunks returns ai_allowed chunks from the whole subject: the tutor reads only this lesson's book
      const chunks = (rows as Chunk[]).filter((c) => c.source_id === a.pathway.source_id).slice(0, 5);
      const input = buildTutorContext({ sectionMarkdown: a.section, chunks, mode: a.mode, sourceAiAllowed: a.source.ai_allowed, message: a.message, selection: a.selection || undefined });

      const { stream: deltas, usage } = ai.tutorStream({ ...input, signal: ac.signal });
      const strip = markerStripper();
      let text = "";
      let failed = false;
      try {
        for await (const d of deltas) {
          const out = strip.push(d);
          text += out;
          if (out) send({ type: "delta", text: out });
        }
      } catch (e) {
        if (!ac.signal.aborted) console.error("tutor: stream failed", e);
        failed = true;
      }
      const stopped = ac.signal.aborted;
      if (!stopped && !failed) {
        const tail = strip.flush();
        text += tail;
        if (tail) send({ type: "delta", text: tail });
      }
      // the usage contract resolves on completed, incomplete and failed. A stopped stream has none: bill output at the cap,
      // since reasoning tokens and text generated before the abort reached the provider are billed but never seen here
      await spend(
        await usage.catch(() => estimateUsage(env.AI_FAKE ? "fake" : env.TUTOR_MODEL, input.instructions.length + input.input.length, TUTOR_MAX_OUTPUT_TOKENS)),
        true,
      );
      if (failed && !stopped) return send({ type: "error", code: "error" });

      const ids = filterCitations(strip.raw, chunks.map((c) => c.id)).ids;
      let thread = a.threadId;
      try {
        if (!thread) {
          const { data, error: terr } = await db.from("tutor_threads").insert({ user_id: a.user, lesson_id: a.lesson, mode: a.mode }).select("id").single();
          if (terr) throw new Error(terr.message);
          thread = data.id as string;
        }
        // two inserts, so created_at orders the question before the answer
        const quoted = a.selection ? `> ${a.selection.replace(/\n/g, "\n> ")}\n\n${a.message}` : a.message;
        const { error: qerr } = await db.from("tutor_messages").insert({ thread_id: thread, role: "user", content: quoted });
        if (qerr) throw new Error(qerr.message);
        const { error: aerr } = await db
          .from("tutor_messages")
          .insert({ thread_id: thread, role: stopped ? "assistant_stopped" : "assistant", content: text, citations: ids });
        if (aerr) throw new Error(aerr.message);
      } catch (e) {
        console.error("tutor: saving the thread failed", e);
      }
      if (stopped) return;

      // chips come only from retrieved rows: the model's text never supplies an id, title or URL
      const url = a.source.url && /^https?:\/\//i.test(a.source.url) ? a.source.url : null;
      send({ type: "citations", items: ids.map((id) => ({ chunkId: id, title: a.source.title, locator: chunks.find((c) => c.id === id)!.locator, url })) });
      send({ type: "done", threadId: thread });
    } catch (e) {
      console.error("tutor:", e);
      send({ type: "error", code: "error" });
    } finally {
      if (!settled) await spend(estimateUsage("fake", 0, 0), true); // failed before the model: nothing billed, release the slot
      if (open) {
        open = false;
        ctrl.close();
      }
    }
  })();
  after(() => run); // the work outlives a stopped response: spend and the stopped message still land
  return new NextResponse(body, { headers: NDJSON });
}
