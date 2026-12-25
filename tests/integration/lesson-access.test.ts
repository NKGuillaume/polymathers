import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, expect, it } from "vitest";
import { visibleLesson } from "@/lib/lesson";
import { localDb } from "./db";

const db = localDb();
const learn = db.schema("learn");
const tag = randomUUID().slice(0, 8);
const one = async (table: string, row: object) => (await learn.from(table).insert(row).select("id").single().throwOnError()).data!.id as string;
let owner: string, stranger: string, subject: string;
const pathways: string[] = [];

beforeAll(async () => {
  const learner = async (name: string) => {
    const { data, error } = await db.auth.admin.createUser({ email: `${name}-${tag}@example.test`, password: tag, email_confirm: true });
    if (error) throw error;
    return data.user.id;
  };
  [owner, stranger] = [await learner("owner"), await learner("stranger")];
  subject = await one("subjects", { slug: `s-${tag}`, name: "S" });
  for (const [name, owner_id] of [["shared", null], ["private", owner]] as const) {
    const pathway_id = await one("pathways", { subject_id: subject, slug: `${name}-${tag}`, title: name, owner_id, kind: owner_id ? "custom" : "curated" });
    pathways.push(pathway_id);
    for (const [position, status] of [[1, "published"], [2, "draft"]] as const) await one("lessons", { pathway_id, slug: `${name}-${status}-${tag}`, position, title: name, status });
  }
});

afterAll(async () => {
  await learn.from("lessons").delete().in("pathway_id", pathways).throwOnError();
  await learn.from("pathways").delete().in("id", pathways).throwOnError();
  await learn.from("subjects").delete().eq("id", subject).throwOnError();
  for (const user of [owner, stranger]) await db.auth.admin.deleteUser(user);
});

it("a lesson is visible when published in a shared pathway or in the learner's own", async () => {
  const sees = async (user: string, lesson: string) => (await visibleLesson(db, user, `${lesson}-${tag}`))?.pathway.slug.replace(`-${tag}`, "") ?? null;
  expect(await sees(stranger, "shared-published")).toBe("shared");
  expect(await sees(owner, "private-published")).toBe("private");
  expect(await sees(stranger, "private-published")).toBeNull();
  expect(await sees(owner, "shared-draft")).toBeNull();
  expect(await sees(owner, "private-draft")).toBeNull();
  expect(await sees(owner, "missing")).toBeNull();
});
