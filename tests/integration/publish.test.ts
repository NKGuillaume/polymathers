import path from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { loadContent, type ContentTree } from "@/lib/content/load";
import { conceptData } from "@/lib/concepts";
import { publish } from "@/lib/content/publish";
import { localDb } from "./db";

const fixtures = () => loadContent(path.resolve(__dirname, "../fixtures/content"));
let db: SupabaseClient;
let learn: ReturnType<SupabaseClient["schema"]>;
const users: string[] = [];

async function cleanup(tree: ContentTree) {
  for (const id of users.splice(0)) await db.auth.admin.deleteUser(id);
  const slugs = (xs: { slug: string }[]) => xs.map((x) => x.slug);
  await learn.from("pathways").delete().in("slug", slugs(tree.pathways));
  await learn.from("concepts").delete().in("slug", slugs(tree.concepts));
  await learn.from("subjects").delete().in("slug", slugs(tree.subjects));
  await learn.from("sources").delete().in("slug", slugs(tree.sources));
}

const count = async (table: string, col: string, vals: string[]) => {
  const { count: n, error } = await learn.from(table).select("*", { count: "exact", head: true }).in(col, vals);
  if (error) throw error;
  return n;
};

beforeAll(async () => {
  db = localDb();
  learn = db.schema("learn");
  await cleanup(fixtures());
});
afterEach(async () => {
  await cleanup(fixtures());
});

describe("publish", () => {
  it("is idempotent: publishing twice gives the same rows", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const snap = async () => [
      await count("lessons", "slug", tree.lessons.map((l) => l.slug)),
      await count("exercises", "lesson_id", (await learn.from("lessons").select("id").in("slug", tree.lessons.map((l) => l.slug))).data!.map((l) => l.id)),
      await count("concepts", "slug", tree.concepts.map((c) => c.slug)),
    ];
    const a = await snap();
      const r2 = await publish(tree, db);
    expect(await snap()).toEqual(a);
    expect(r2.upserted.lessons).toBe(tree.lessons.length);
    const { data } = await learn.from("lessons").select("status").in("slug", tree.lessons.map((l) => l.slug));
    expect(data!.every((l) => l.status === "published")).toBe(true);
  });

  it("stores a related link once, whichever side names it, and drops it when the content does", async () => {
    const tree = fixtures();
    const [series, halving] = ["series", "halving"].map((slug) => tree.concepts.find((c) => c.slug === slug)!);
    const links = async () => {
      await publish(tree, db);
      const { data: ids } = await learn.from("concepts").select("id, slug").in("slug", ["series", "halving"]).throwOnError();
      const { data } = await learn.from("concept_links").select("concept_id, related_id").in("concept_id", ids!.map((c) => c.id)).throwOnError();
      return data!.map((l) => [l.concept_id, l.related_id].map((id) => ids!.find((c) => c.id === id)!.slug).sort());
    };
    await links();
    const before = (await conceptData(db)).prereqs;
    series.related = ["halving"];
    expect(await links()).toEqual([["halving", "series"]]);
    const after = await conceptData(db);
    expect(after.graph.edges.filter((e) => e.kind === "related" && [e.from, e.to].every((id) => ["series", "halving"].includes(after.graph.nodes.find((n) => n.id === id)!.slug)))).toHaveLength(1);
    expect(after.prereqs).toEqual(before);
    [series.related, halving.related] = [[], ["series"]];
    expect(await links()).toEqual([["halving", "series"]]);
    halving.related = [];
    expect(await links()).toEqual([]);
  });

  it("stores a choice without saying which option is right, and keeps every key in answer_key", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const { data } = await learn.from("exercises").select("slug, format, stage, options, answer_key").in("slug", ["sums--q1", "sums--n1", "sums--e1"]).order("slug").throwOnError();
    const [text, numeric, choice] = data!;
    expect(choice).toMatchObject({ format: "choice", stage: "recall", options: [{ key: "a", text: "1 + 2 + 3" }, { key: "b", text: "1, 2, 3" }], answer_key: { correct: "a" } });
    expect(JSON.stringify(choice.options)).not.toMatch(/correct|note/);
    expect(numeric).toMatchObject({ format: "numeric", stage: "apply", answer_key: { value: 12, tolerance: 0 } });
    expect(text).toMatchObject({ format: "text", answer_key: null });
  });

  it("throws orphan_slug and writes nothing when a renamed lesson has an attempt", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const { data: u, error } = await db.auth.admin.createUser({ email: `pub-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(u.user.id);
    const ex = (await learn.from("exercises").select("id").eq("slug", `${tree.lessons[0].slug}--c1`).single()).data!;
    await learn.from("attempts").insert({ user_id: u.user.id, exercise_id: ex.id, answer: "x" }).throwOnError();

    const renamed = fixtures();
    renamed.lessons[0].slug = "sums-renamed";
    await expect(publish(renamed, db, { allowDraft: true })).rejects.toThrow(/orphan_slug.*sums/);
    expect(await count("lessons", "slug", ["sums-renamed"])).toBe(0);
    const old = (await learn.from("lessons").select("status").eq("slug", tree.lessons[0].slug).single()).data!;
    expect(old.status).toBe("published");
  });

  it("drafts a missing lesson and deletes a missing exercise when no learner data exists", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const next = fixtures();
    const gone = next.lessons.pop()!;
    next.lessons[0].exercises = next.lessons[0].exercises.filter((e) => e.key !== "c1");
    await publish(next, db, { allowDraft: true });
    expect((await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!.status).toBe("draft");
    expect(await count("exercises", "slug", [`${next.lessons[0].slug}--c1`])).toBe(0);
  });

  it("hides a removed lesson that was only opened and keeps the learner's place, but refuses once it is finished", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const next = fixtures();
    const removed = next.lessons.pop()!;
    const lessonId = (await learn.from("lessons").select("id").eq("slug", removed.slug).single().throwOnError()).data!.id;
    const { data: learner, error } = await db.auth.admin.createUser({ email: `opened-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(learner.user.id);
    const place = { user_id: learner.user.id, lesson_id: lessonId, section_reached: removed.sections[0].key };
    await learn.from("lesson_progress").insert({ ...place, completed_at: new Date().toISOString() }).throwOnError();
    await expect(publish(next, db, { allowDraft: true })).rejects.toThrow(`orphan_slug: ${removed.slug}`);

    await learn.from("lesson_progress").update({ completed_at: null }).eq("lesson_id", lessonId).eq("user_id", learner.user.id).throwOnError();
    await publish(next, db, { allowDraft: true });
    expect((await learn.from("lessons").select("status").eq("id", lessonId).single().throwOnError()).data!.status).toBe("draft");
    const { data: kept } = await learn.from("lesson_progress").select("section_reached").eq("lesson_id", lessonId).throwOnError();
    expect(kept).toEqual([{ section_reached: place.section_reached }]);
  });

  it("deletes hundreds of questions with long names in one publish", async () => {
    const tree = fixtures();
    const lesson = tree.lessons[0];
    const kept = lesson.exercises;
    const tooManyForOneRequest = 300;
    const extra = Array.from({ length: tooManyForOneRequest }, (_, i) => ({ ...kept[0], key: `a-question-with-a-name-as-long-as-the-real-ones-${i}` }));
    lesson.exercises = [...kept, ...extra];
    await publish(tree, db);
    lesson.exercises = kept;
    await publish(tree, db);
    const { data } = await learn.from("exercises").select("slug").like("slug", `${lesson.slug}--a-question-with%`).throwOnError();
    expect(data).toEqual([]);
  });

  it("keeps every link between lessons and ideas when the connection drops, wherever that happens", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const links = async () => {
      const lessons = (await learn.from("lessons").select("id").in("slug", tree.lessons.map((lesson) => lesson.slug)).throwOnError()).data!.map((lesson) => lesson.id);
      const concepts = (await learn.from("concepts").select("id").in("slug", tree.concepts.map((concept) => concept.slug)).throwOnError()).data!.map((concept) => concept.id);
      return { taught: await count("lesson_concepts", "lesson_id", lessons), needed: await count("concept_prereqs", "concept_id", concepts) };
    };
    const whole = await links();
    expect(whole).toEqual({ taught: tree.lessons.flatMap((lesson) => lesson.concepts).length, needed: tree.concepts.flatMap((concept) => concept.prereqs).length });

    const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
    const publishCutAt = async (lostWrite: number) => {
      let writes = 0;
      const dropping: typeof fetch = async (url, init) => {
        const isWrite = !["GET", "HEAD"].includes(init?.method ?? "GET");
        if (isWrite && ++writes === lostWrite) return new Response('{"message":"connection lost"}', { status: 400 });
        return fetch(url, init);
      };
      const flaky = createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false }, global: { fetch: dropping } });
      return publish(tree, flaky).then(() => "finished", (error: Error) => error.message);
    };
    let lostWrite = 1;
    while ((await publishCutAt(lostWrite)) !== "finished") {
      expect({ lostWrite, ...(await links()) }).toEqual({ lostWrite, ...whole });
      lostWrite++;
    }
    expect(lostWrite).toBeGreaterThan(1);
  });

  it("drops a link that the content no longer has", async () => {
    await publish(fixtures(), db);
    const next = fixtures();
    const series = next.concepts.find((concept) => concept.slug === "series")!;
    const [lesson] = next.lessons;
    series.prereqs = [];
    lesson.concepts = ["series"];
    await publish(next, db);
    const { data: needs } = await learn.from("concept_prereqs").select("concepts!concept_id!inner(slug)").eq("concepts.slug", "series").throwOnError();
    const { data: teaches } = await learn.from("lesson_concepts").select("lessons!inner(slug), concepts!inner(slug)").eq("lessons.slug", lesson.slug).throwOnError();
    expect(needs).toEqual([]);
    expect(teaches).toEqual([{ lessons: { slug: lesson.slug }, concepts: { slug: "series" } }]);
  });

  const connectionThat = (before: (method: string, address: string) => Promise<void> | void) => {
    const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
    const watched: typeof fetch = async (address, init) => {
      await before(init?.method ?? "GET", decodeURIComponent(String(address)));
      return fetch(address, init);
    };
    return createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false }, global: { fetch: watched } });
  };

  it("two different publishes at once never leave a lesson without ideas", async () => {
    await publish(fixtures(), db);
    const teaching = (concept: string) => {
      const tree = fixtures();
      tree.lessons[0].concepts = [concept];
      return tree;
    };
    let arrived = 0;
    let bothArrived = () => {};
    const meeting = new Promise<void>((resolve) => { bothArrived = resolve; });
    const waitForTheOther = async (method: string, address: string) => {
      if (method !== "GET" || !address.includes("/lesson_concepts")) return;
      if (++arrived === 2) bothArrived();
      await meeting;
    };
    await Promise.all(["sequence", "series"].map((concept) => publish(teaching(concept), connectionThat(waitForTheOther))));
    const { data: taught } = await learn.from("lesson_concepts").select("concept_id, lessons!inner(slug)").eq("lessons.slug", fixtures().lessons[0].slug).throwOnError();
    expect(taught!.length).toBeGreaterThan(0);
  });

  it("keeps a question that somebody answers while the publish is running", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const { data: learner, error } = await db.auth.admin.createUser({ email: `meanwhile-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(learner.user.id);
    const slug = `${tree.lessons[0].slug}--c1`;
    const question = (await learn.from("exercises").select("id").eq("slug", slug).single().throwOnError()).data!;
    let isAnswered = false;
    const answerAtFirstWrite = async (method: string) => {
      if (method === "GET" || isAnswered) return;
      isAnswered = true;
      await learn.from("attempts").insert({ user_id: learner.user.id, exercise_id: question.id, answer: "x" }).throwOnError();
    };
    const next = fixtures();
    next.lessons[0].exercises = next.lessons[0].exercises.filter((exercise) => exercise.key !== "c1");
    await expect(publish(next, connectionThat(answerAtFirstWrite))).rejects.toThrow(`orphan_slug: ${slug}`);
    expect(await count("attempts", "exercise_id", [question.id])).toBe(1);
  });

  it("removes hundreds of old links from one lesson", async () => {
    const tooManyForOneRequest = 300;
    const tree = fixtures();
    const extra = Array.from({ length: tooManyForOneRequest }, (_, i) => ({ ...tree.concepts[0], slug: `many-ideas-${i}`, name: `Idea ${i}`, prereqs: [], related: [] }));
    const wide = { ...tree, concepts: [...tree.concepts, ...extra] };
    const [lesson] = wide.lessons;
    const kept = lesson.concepts;
    lesson.concepts = [...kept, ...extra.map((concept) => concept.slug)];
    await publish(wide, db);
    lesson.concepts = kept;
    await publish(wide, db);
    const lessonId = (await learn.from("lessons").select("id").eq("slug", lesson.slug).single().throwOnError()).data!.id;
    expect(await count("lesson_concepts", "lesson_id", [lessonId])).toBe(kept.length);
    await learn.from("concepts").delete().like("slug", "many-ideas-%").throwOnError();
  });

  it("refuses to delete a question that somebody answered in practice", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const { data: learner, error } = await db.auth.admin.createUser({ email: `practised-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(learner.user.id);
    const slug = `${tree.lessons[0].slug}--c1`;
    const question = (await learn.from("exercises").select("id").eq("slug", slug).single().throwOnError()).data!;
    await learn.from("practice_answers").insert({ user_id: learner.user.id, exercise_id: question.id, score: 1, helped: false }).throwOnError();
    const next = fixtures();
    next.lessons[0].exercises = next.lessons[0].exercises.filter((exercise) => exercise.key !== "c1");
    await expect(publish(next, db)).rejects.toThrow(`orphan_slug: ${slug}`);
    expect(await count("practice_answers", "exercise_id", [question.id])).toBe(1);
  });

  it("throws empty_content for a tree with no lessons", async () => {
    const tree = fixtures();
    tree.lessons = [];
    await expect(publish(tree, db, { allowDraft: true })).rejects.toThrow(/empty_content/);
  });

  it("refuses to draft without allowDraft and writes nothing", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const partial = fixtures();
    const gone = partial.lessons.pop()!;
    partial.lessons[0].title = "Changed title";
    await expect(publish(partial, db)).rejects.toThrow(/draft_requires_flag.*/);
    const row = (await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!;
    expect(row.status).toBe("published");
    const first = (await learn.from("lessons").select("title").eq("slug", partial.lessons[0].slug).single()).data!;
    expect(first.title).not.toBe("Changed title");
  });

  it("aborts with plan_changed when the plan differs from the confirmed one", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const { plan } = await import("@/lib/content/publish");
    const confirmed = await plan(tree, db);
    const partial = fixtures();
    partial.lessons.pop();
    await expect(publish(partial, db, { allowDraft: true, expectPlan: confirmed })).rejects.toThrow(/plan_changed/);
  });
});
