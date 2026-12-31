import type { SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { ALL_PAGES_SEEN, PAGE_MAX_LENGTH } from "@/lib/lesson-page";
import { localDb } from "./db";
import { enrolledLearner } from "./new-learner";

const signedIn: { client: SupabaseClient | null } = { client: null };
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => signedIn.client }));

const db = localDb();
const learn = db.schema("learn");
let learner: { id: string; client: SupabaseClient };

const save = async (...place: [string, string, string?]) => (await import("@/app/(app)/lesson/[slug]/actions")).markSection(...place);
const savedPlace = async () => (await learn.from("lesson_progress").select("section_reached, last_page, completed_at").eq("user_id", learner.id).throwOnError()).data!;

beforeAll(async () => {
  learner = await enrolledLearner(db, "sums");
  signedIn.client = learner.client;
});
beforeEach(async () => {
  await learn.from("lesson_progress").delete().eq("user_id", learner.id).throwOnError();
});
afterAll(async () => {
  await db.auth.admin.deleteUser(learner.id);
});

it("keeps the page a learner is on, and the furthest idea, also when they go back", async () => {
  expect(await save("sums", "sequence", "sequence/one")).toBe("saved");
  expect(await savedPlace()).toEqual([{ section_reached: "sequence", last_page: "sequence/one", completed_at: null }]);
  await save("sums", "adding", "adding/two");
  await save("sums", "sequence", "sequence/one");
  expect(await savedPlace()).toEqual([{ section_reached: "adding", last_page: "sequence/one", completed_at: null }]);
  await save("sums", "adding", ALL_PAGES_SEEN);
  await save("sums", "adding", ALL_PAGES_SEEN);
  expect(await savedPlace()).toEqual([{ section_reached: "adding", last_page: ALL_PAGES_SEEN, completed_at: null }]);
});

it("reading the full version never moves the page in the step-by-step lesson", async () => {
  await save("sums", "sequence", "sequence/one");
  await save("sums", "adding");
  expect(await savedPlace()).toEqual([{ section_reached: "adding", last_page: "sequence/one", completed_at: null }]);
});

it("saves from two tabs at once both succeed and leave one whole place", async () => {
  const TABS = 2;
  const pages = ["sequence/one", "adding/two"];
  await Promise.all(Array.from({ length: TABS }, (_, tab) => save("sums", pages[tab].split("/")[0], pages[tab])));
  const [place] = await savedPlace();
  expect(place.section_reached).toBe("adding");
  expect(pages).toContain(place.last_page);
});

it("refuses a page that is not in the lesson, too long or no text, and saves nothing", async () => {
  const tooLong = `sequence/${"x".repeat(PAGE_MAX_LENGTH)}`;
  for (const page of ["elsewhere/one", "", tooLong, 3 as unknown as string, null as unknown as string, {} as unknown as string])
    await expect(save("sums", "sequence", page), String(page)).rejects.toThrow("markSection");
  expect(await savedPlace()).toEqual([]);
});

it("a learner sees only their own page, and can't write one past the app", async () => {
  await save("sums", "sequence", "sequence/one");
  const other = await enrolledLearner(db, "sums");
  try {
    const theirs = other.client.schema("learn").from("lesson_progress");
    expect((await theirs.select("last_page")).data).toEqual([]);
    expect((await learner.client.schema("learn").from("lesson_progress").update({ last_page: "adding/two" }).eq("user_id", learner.id)).error).not.toBeNull();
    expect((await savedPlace())[0].last_page).toBe("sequence/one");
  } finally {
    await db.auth.admin.deleteUser(other.id);
  }
});
