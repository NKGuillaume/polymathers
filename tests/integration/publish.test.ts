import path from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadContent, type ContentTree } from "@/lib/content/load";
import { publish } from "@/lib/content/publish";
import { localDb } from "./db";

const embed = vi.fn(async (texts: string[]) => texts.map(() => new Array(1536).fill(0.01)));
vi.mock("@/lib/ai/provider", () => ({ aiProvider: () => ({ embed }) }));

const fixtures = () => loadContent(path.resolve(__dirname, "../fixtures/content"));
let db: SupabaseClient;
let learn: ReturnType<SupabaseClient["schema"]>;
const users: string[] = [];

async function cleanup(tree: ContentTree) {
  for (const id of users.splice(0)) await db.auth.admin.deleteUser(id); // cascades attempts/progress
  const slugs = (xs: { slug: string }[]) => xs.map((x) => x.slug);
  await learn.from("pathways").delete().in("slug", slugs(tree.pathways)); // cascades lessons, exercises
  await learn.from("concepts").delete().in("slug", slugs(tree.concepts));
  await learn.from("subjects").delete().in("slug", slugs(tree.subjects));
  await learn.from("sources").delete().in("slug", slugs(tree.sources)); // cascades chunks
}

const count = async (table: string, col: string, vals: string[]) => {
  const { count: n, error } = await learn.from(table).select("*", { count: "exact", head: true }).in(col, vals);
  if (error) throw error;
  return n;
};

beforeAll(async () => {
  db = localDb();
  learn = db.schema("learn");
  await cleanup(fixtures()); // e2e setup may have published (and embedded) the same fixtures
});
afterEach(async () => {
  await cleanup(fixtures());
  embed.mockClear();
});

describe("publish", () => {
  it("is idempotent: publishing twice gives the same rows, and re-embeds nothing", async () => {
    const tree = fixtures();
    const r1 = await publish(tree, db, { embed: true });
    const snap = async () => [
      await count("lessons", "slug", tree.lessons.map((l) => l.slug)),
      await count("exercises", "lesson_id", (await learn.from("lessons").select("id").in("slug", tree.lessons.map((l) => l.slug))).data!.map((l) => l.id)),
      await count("concepts", "slug", tree.concepts.map((c) => c.slug)),
      (await learn.from("source_chunks").select("id", { count: "exact", head: true })).count,
    ];
    const a = await snap();
    expect(r1.embeddedChunks).toBeGreaterThan(0);
    embed.mockClear();
    const r2 = await publish(tree, db, { embed: true });
    expect(await snap()).toEqual(a);
    expect(r2.embeddedChunks).toBe(0);
    expect(embed).not.toHaveBeenCalled();
    expect(r2.upserted.lessons).toBe(tree.lessons.length);
    const { data } = await learn.from("lessons").select("status").in("slug", tree.lessons.map((l) => l.slug));
    expect(data!.every((l) => l.status === "published")).toBe(true);
  });

  it("stores a choice without saying which option is right, and keeps every key in answer_key", async () => {
    const tree = fixtures();
    await publish(tree, db, { embed: false });
    const { data } = await learn.from("exercises").select("slug, format, stage, options, answer_key").in("slug", ["sums--q1", "sums--n1", "sums--e1"]).order("slug").throwOnError();
    const [text, numeric, choice] = data!;
    expect(choice).toMatchObject({ format: "choice", stage: "recall", options: [{ key: "a", text: "1 + 2 + 3" }, { key: "b", text: "1, 2, 3" }], answer_key: { correct: "a" } });
    expect(JSON.stringify(choice.options)).not.toMatch(/correct|note/);
    expect(numeric).toMatchObject({ format: "numeric", stage: "apply", answer_key: { value: 12, tolerance: 0 } });
    expect(text).toMatchObject({ format: "text", answer_key: null });
  });

  it("stores chunks without embeddings, and never calls embed, for an ai_allowed:false source", async () => {
    const tree = fixtures();
    tree.sources.forEach((s) => (s.ai_allowed = false));
    const r = await publish(tree, db, { embed: true });
    expect(r.embeddedChunks).toBe(0);
    expect(embed).not.toHaveBeenCalled();
    const src = (await learn.from("sources").select("id").eq("slug", tree.sources[0].slug).single()).data!;
    const { data } = await learn.from("source_chunks").select("embedding").eq("source_id", src.id);
    expect(data!.length).toBeGreaterThan(0);
    expect(data!.every((c) => c.embedding === null)).toBe(true);
  });

  it("throws orphan_slug and writes nothing when a renamed lesson has an attempt", async () => {
    const tree = fixtures();
    await publish(tree, db, { embed: false });
    const { data: u, error } = await db.auth.admin.createUser({ email: `pub-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(u.user.id);
    const ex = (await learn.from("exercises").select("id").eq("slug", `${tree.lessons[0].slug}--c1`).single()).data!;
    await learn.from("attempts").insert({ user_id: u.user.id, exercise_id: ex.id, answer: "x" }).throwOnError();

    const renamed = fixtures();
    renamed.lessons[0].slug = "sums-renamed";
    await expect(publish(renamed, db, { embed: false, allowDraft: true })).rejects.toThrow(/orphan_slug.*sums/);
    expect(await count("lessons", "slug", ["sums-renamed"])).toBe(0);
    const old = (await learn.from("lessons").select("status").eq("slug", tree.lessons[0].slug).single()).data!;
    expect(old.status).toBe("published");
  });

  it("drafts a missing lesson and deletes a missing exercise when no learner data exists", async () => {
    const tree = fixtures();
    await publish(tree, db, { embed: false });
    const next = fixtures();
    const gone = next.lessons.pop()!;
    next.lessons[0].exercises = next.lessons[0].exercises.filter((e) => e.key !== "c1");
    await publish(next, db, { embed: false, allowDraft: true });
    expect((await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!.status).toBe("draft");
    expect(await count("exercises", "slug", [`${next.lessons[0].slug}--c1`])).toBe(0);
  });

  it("throws empty_content for a tree with no lessons", async () => {
    const tree = fixtures();
    tree.lessons = [];
    await expect(publish(tree, db, { embed: false, allowDraft: true })).rejects.toThrow(/empty_content/);
  });

  it("refuses to draft without allowDraft and writes nothing", async () => {
    const tree = fixtures();
    await publish(tree, db, { embed: false });
    const partial = fixtures();
    const gone = partial.lessons.pop()!;
    partial.lessons[0].title = "Changed title";
    await expect(publish(partial, db, { embed: false })).rejects.toThrow(/draft_requires_flag.*/);
    const row = (await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!;
    expect(row.status).toBe("published");
    const first = (await learn.from("lessons").select("title").eq("slug", partial.lessons[0].slug).single()).data!;
    expect(first.title).not.toBe("Changed title");
  });

  it("aborts with plan_changed when the plan differs from the confirmed one", async () => {
    const tree = fixtures();
    await publish(tree, db, { embed: false });
    const { plan } = await import("@/lib/content/publish");
    const confirmed = await plan(tree, db);
    const partial = fixtures();
    partial.lessons.pop();
    await expect(publish(partial, db, { embed: false, allowDraft: true, expectPlan: confirmed })).rejects.toThrow(/plan_changed/);
  });

  it("clears old embeddings when a source flips to ai_allowed:false, even if unreferenced", async () => {
    const tree = fixtures();
    await publish(tree, db, { embed: true });
    const src = (await learn.from("sources").select("id").eq("slug", tree.sources[0].slug).single()).data!;
    const nonNull = async () => (await learn.from("source_chunks").select("id", { count: "exact", head: true }).eq("source_id", src.id).not("embedding", "is", null)).count;
    expect(await nonNull()).toBeGreaterThan(0);
    const flipped = fixtures();
    flipped.sources.forEach((s) => (s.ai_allowed = false));
    flipped.pathways.forEach((w) => (w.source = "other-source"));
    flipped.sources.push({ ...flipped.sources[0], slug: "other-source", ai_allowed: true });
    await publish(flipped, db, { embed: false, allowDraft: true });
    expect(await nonNull()).toBe(0);
    await learn.from("sources").delete().eq("slug", "other-source");
  });
});
