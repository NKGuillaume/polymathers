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

beforeAll(() => {
  db = localDb();
  learn = db.schema("learn");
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
    await expect(publish(renamed, db, { embed: false })).rejects.toThrow(/orphan_slug.*sums/);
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
    await publish(next, db, { embed: false });
    expect((await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!.status).toBe("draft");
    expect(await count("exercises", "slug", [`${next.lessons[0].slug}--c1`])).toBe(0);
  });
});
