import path from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadContent, type ContentTree } from "@/lib/content/load";
import { conceptData } from "@/lib/concepts";
import { plan, publish } from "@/lib/content/publish";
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

  it("drafts a missing lesson and stops asking a missing question, and asks it again when it comes back", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const next = fixtures();
    const gone = next.lessons.pop()!;
    next.lessons[0].exercises = next.lessons[0].exercises.filter((e) => e.key !== "c1");
    await publish(next, db, { allowDraft: true });
    expect((await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!.status).toBe("draft");
    const kind = async () => (await learn.from("exercises").select("kind").eq("slug", `${next.lessons[0].slug}--c1`).single().throwOnError()).data!.kind;
    expect(await kind()).toBe("exercise");
    expect((await plan(next, db)).toRetire).toEqual([]);
    await publish(tree, db);
    expect(await kind()).toBe("check");
    expect((await learn.from("lessons").select("status").eq("slug", gone.slug).single()).data!.status).toBe("published");
  });

  it("stops asking an answered question that its lesson retires, keeps its answers, and refuses one that is only missing", async () => {
    const tree = fixtures();
    await publish(tree, db);
    const { data: learner, error } = await db.auth.admin.createUser({ email: `retired-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(learner.user.id);
    const slug = `${tree.lessons[0].slug}--c1`;
    const { data: question } = await learn.from("exercises").select("id").eq("slug", slug).single().throwOnError();
    await learn.from("attempts").insert({ user_id: learner.user.id, exercise_id: question!.id, answer: "x" }).throwOnError();
    const next = fixtures();
    next.lessons[0].exercises = next.lessons[0].exercises.filter((e) => e.key !== "c1");
    await expect(publish(next, db)).rejects.toThrow(`orphan_slug: ${slug}`);
    next.lessons[0].retired = ["c1"];
    await publish(next, db);
    const { data: kept } = await learn.from("attempts").select("answer, exercises(kind)").eq("user_id", learner.user.id).throwOnError();
    expect(kept).toEqual([{ answer: "x", exercises: { kind: "exercise" } }]);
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

  it("retires hundreds of questions with long names in one publish", async () => {
    const tree = fixtures();
    const lesson = tree.lessons[0];
    const kept = lesson.exercises;
    const tooManyForOneRequest = 300;
    const extra = Array.from({ length: tooManyForOneRequest }, (_, i) => ({ ...kept[0], key: `a-question-with-a-name-as-long-as-the-real-ones-${i}` }));
    lesson.exercises = [...kept, ...extra];
    await publish(tree, db);
    lesson.exercises = kept;
    await publish(tree, db);
    const { data } = await learn.from("exercises").select("kind").like("slug", `${lesson.slug}--a-question-with%`).throwOnError();
    expect(data!.map((question) => question.kind)).toEqual(extra.map(() => "exercise"));
  });

  it("can stop before any write: learners keep whole lessons, and running it again finishes the job", async () => {
    const [before, after] = [fixtures(), fixtures()];
    const added = before.lessons.pop()!;
    const removed = after.lessons.shift()!;
    const kept = after.lessons.filter((lesson) => lesson.slug !== added.slug);
    const retaught = kept[0];
    const newIdea = after.concepts.find((concept) => !retaught.concepts.includes(concept.slug))!.slug;
    retaught.concepts = [newIdea];
    retaught.exercises = retaught.exercises.map((exercise) => ({ ...exercise, concept: newIdea }));
    const lessonSlugs = [...new Set([...before.lessons, ...after.lessons].map((lesson) => lesson.slug))];
    const shown = async () => {
      const { data } = await learn.from("lessons").select("slug, title, lesson_concepts(concept_id), exercises(kind, concept_id)").eq("status", "published").in("slug", lessonSlugs).order("slug").throwOnError();
      return data!.map((lesson) => ({ slug: lesson.slug, ideas: lesson.lesson_concepts.length, checkpoint: lesson.exercises.filter((exercise) => exercise.kind === "end_check" && lesson.lesson_concepts.some((idea) => idea.concept_id === exercise.concept_id)).length }));
    };
    const links = async () => (await learn.from("concept_prereqs").select("concept_id, prereq_id, concepts!concept_prereqs_concept_id_fkey!inner(slug)").in("concepts.slug", after.concepts.map((concept) => concept.slug)).throwOnError()).data!.length;

    await publish(before, db);
    const linksBefore = await links();
    await publish(after, db, { allowDraft: true });
    const finished = await shown();
    expect(finished.map((lesson) => lesson.slug)).not.toContain(removed.slug);

    let stopped = true;
    for (let stopAt = 1; stopped; stopAt++) {
      await cleanup(fixtures());
      await publish(before, db);
      const dying = localDb((writeNumber) => {
        if (writeNumber >= stopAt) throw new Error("the connection died");
      });
      stopped = await publish(after, dying, { allowDraft: true }).then(() => false, (error: Error) => {
        expect(error.message).toContain("the connection died");
        return true;
      });
      const seen = await shown();
      expect(seen.map((lesson) => lesson.slug)).toEqual(expect.arrayContaining(kept.map((lesson) => lesson.slug)));
      for (const lesson of seen) {
        expect(lesson.ideas, `${lesson.slug} lost its ideas at write ${stopAt}`).toBeGreaterThan(0);
        expect(lesson.checkpoint, `${lesson.slug} has a checkpoint with nothing to ask at write ${stopAt}`).toBeGreaterThan(0);
      }
      expect(await links(), `links between ideas were lost at write ${stopAt}`).toBeGreaterThanOrEqual(linksBefore);
      await publish(after, db, { allowDraft: true });
      expect(await shown()).toEqual(finished);
    }
  }, 180_000);

  it.each(["answers", "finishes"] as const)("keeps a removed lesson up when a learner %s it while the publish runs", async (act) => {
    await publish(fixtures(), db);
    const next = fixtures();
    const removed = next.lessons.pop()!;
    const { data: lesson } = await learn.from("lessons").select("id, exercises(id)").eq("slug", removed.slug).single().throwOnError();
    let writes = 0;
    await publish(next, localDb((writeNumber) => { writes = writeNumber; }), { allowDraft: true });
    for (let actAt = 1; actAt <= writes; actAt++) {
      await publish(fixtures(), db);
      const { data: learner, error } = await db.auth.admin.createUser({ email: `racing-${actAt}-${Date.now()}@example.test`, email_confirm: true });
      if (error) throw error;
      const user_id = learner.user.id;
      const busy = localDb(async (writeNumber) => {
        if (writeNumber !== actAt) return;
        if (act === "answers") await learn.from("attempts").insert({ user_id, exercise_id: lesson!.exercises[0].id, answer: "x" }).throwOnError();
        else await learn.from("lesson_progress").insert({ user_id, lesson_id: lesson!.id, completed_at: new Date().toISOString() }).throwOnError();
      });
      await publish(next, busy, { allowDraft: true }).catch((e: Error) => expect(e.message).toContain(removed.slug));
      const { data: now } = await learn.from("lessons").select("status").eq("id", lesson!.id).single().throwOnError();
      expect(now!.status, `hidden after write ${actAt}`).toBe("published");
      await db.auth.admin.deleteUser(user_id);
    }
  }, 180_000);

  it("refuses to run over a lesson that a learner practised, or that a stopped run hid after it was answered", async () => {
    await publish(fixtures(), db);
    const next = fixtures();
    const removed = next.lessons.pop()!;
    const { data: lesson } = await learn.from("lessons").select("id, exercises(id)").eq("slug", removed.slug).single().throwOnError();
    const { data: learner, error } = await db.auth.admin.createUser({ email: `practised-${Date.now()}@example.test`, email_confirm: true });
    if (error) throw error;
    users.push(learner.user.id);
    await learn.from("practice_answers").insert({ user_id: learner.user.id, exercise_id: lesson!.exercises[0].id, score: 1, helped: false }).throwOnError();
    await expect(publish(next, db, { allowDraft: true })).rejects.toThrow(`orphan_slug: ${removed.slug}`);
    await learn.from("lessons").update({ status: "draft" }).eq("id", lesson!.id).throwOnError();
    await expect(publish(next, db, { allowDraft: true })).rejects.toThrow(`orphan_slug: ${removed.slug}`);
    await publish(fixtures(), db);
    expect((await learn.from("lessons").select("status").eq("id", lesson!.id).single().throwOnError()).data!.status).toBe("published");
  });

  it("hides hundreds of lessons with long names in one publish", async () => {
    const tree = fixtures();
    const tooManyForOneRequest = 200;
    const extra = Array.from({ length: tooManyForOneRequest }, (_, i) => ({ ...tree.lessons[0], slug: `a-lesson-with-a-name-longer-than-any-real-one-${i}`, exercises: [tree.lessons[0].exercises.find((exercise) => exercise.kind === "end_check")!] }));
    tree.lessons.push(...extra);
    await publish(tree, db);
    await publish(fixtures(), db, { allowDraft: true });
    const { data } = await learn.from("lessons").select("status").like("slug", "a-lesson-with-a-name%").throwOnError();
    expect(data!.map((lesson) => lesson.status)).toEqual(extra.map(() => "draft"));
  });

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
    const waitForTheOther = async (address: string) => {
      if (!address.includes("/lesson_concepts")) return;
      if (++arrived === 2) bothArrived();
      await meeting;
    };
    await Promise.all(["sequence", "series"].map((concept) => publish(teaching(concept), localDb(undefined, waitForTheOther))));
    const { data: taught } = await learn.from("lesson_concepts").select("concept_id, lessons!inner(slug)").eq("lessons.slug", fixtures().lessons[0].slug).throwOnError();
    expect(taught!.length).toBeGreaterThan(0);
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

  it("never loses an answer to a removed question, whether it was practised before or answered while the publish runs", async () => {
    const next = fixtures();
    const lesson = next.lessons[0];
    lesson.exercises = lesson.exercises.filter((exercise) => exercise.key !== "c1");
    let writes = 0;
    await publish(fixtures(), db);
    await publish(next, localDb((writeNumber) => { writes = writeNumber; }));
    for (let actAt = 0; actAt <= writes; actAt++) {
      await publish(fixtures(), db);
      const { data: question } = await learn.from("exercises").select("id").eq("slug", `${lesson.slug}--c1`).single().throwOnError();
      const { data: learner, error } = await db.auth.admin.createUser({ email: `asked-${actAt}-${Date.now()}@example.test`, email_confirm: true });
      if (error) throw error;
      const answered = { user_id: learner.user.id, exercise_id: question!.id };
      const practise = () => learn.from("practice_answers").insert({ ...answered, score: 0, helped: false }).throwOnError();
      if (actAt === 0) await practise();
      const busy = localDb(async (writeNumber) => {
        if (writeNumber !== actAt) return;
        await practise();
        await learn.from("attempts").insert({ ...answered, answer: "x" }).throwOnError();
      });
      await publish(next, busy);
      for (const table of actAt ? ["practice_answers", "attempts"] : ["practice_answers"]) {
        const { data: left } = await learn.from(table).select("id").eq("user_id", answered.user_id).throwOnError();
        expect(left, `${table} lost at write ${actAt}`).toHaveLength(1);
      }
      await db.auth.admin.deleteUser(answered.user_id);
    }
  }, 180_000);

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
    const confirmed = await plan(tree, db);
    const partial = fixtures();
    partial.lessons.pop();
    await expect(publish(partial, db, { allowDraft: true, expectPlan: confirmed })).rejects.toThrow(/plan_changed/);
  });
});
