import type { SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import type { LastPlace } from "@/lib/last-place";
import { ALL_PAGES_SEEN, PAGE_MAX_LENGTH } from "@/lib/lesson-page";
import { localDb } from "./db";
import { enrolledLearner } from "./new-learner";

const signedIn: { client: SupabaseClient | null } = { client: null };
vi.mock("@/lib/supabase/server", () => ({ serverClient: async () => signedIn.client }));

const db = localDb();
const learn = db.schema("learn");
let learner: { id: string; client: SupabaseClient };

const LEVELS: LastPlace["levels"] = { sequence: "intermediate", series: "beginner" };
const at = (page: string): LastPlace => ({ page, levels: LEVELS });
const save = async (idea: string, place?: LastPlace) => (await import("@/app/(app)/lesson/[slug]/actions")).markSection("sums", idea, place);
const savedPlace = async () => (await learn.from("lesson_progress").select("section_reached, last_place, completed_at").eq("user_id", learner.id).throwOnError()).data!;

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
  expect(await save("sequence", at("sequence/one"))).toBe("saved");
  expect(await savedPlace()).toEqual([{ section_reached: "sequence", last_place: at("sequence/one"), completed_at: null }]);
  await save("adding", at("adding/two"));
  await save("sequence", at("sequence/one"));
  expect(await savedPlace()).toEqual([{ section_reached: "adding", last_place: at("sequence/one"), completed_at: null }]);
  await save("adding", at(ALL_PAGES_SEEN));
  await save("adding", at(ALL_PAGES_SEEN));
  expect(await savedPlace()).toEqual([{ section_reached: "adding", last_place: at(ALL_PAGES_SEEN), completed_at: null }]);
});

it("reading the full version never moves the page in the step-by-step lesson", async () => {
  await save("sequence", at("sequence/one"));
  await save("adding");
  expect(await savedPlace()).toEqual([{ section_reached: "adding", last_place: at("sequence/one"), completed_at: null }]);
});

it("saves from two tabs at once both succeed and leave one whole place", async () => {
  const TABS = 2;
  const pages = ["sequence/one", "adding/two"];
  await Promise.all(Array.from({ length: TABS }, (_, tab) => save(pages[tab].split("/")[0], at(pages[tab]))));
  const [place] = await savedPlace();
  expect(place.section_reached).toBe("adding");
  expect(pages.map(at)).toContainEqual(place.last_place);
});

it("refuses a place that is not in the lesson, too long or malformed, and saves nothing", async () => {
  const refused: unknown[] = [
    at("elsewhere/one"), at(""), at(`sequence/${"x".repeat(PAGE_MAX_LENGTH)}`), at("sequence/\u0000".replace("sequence", "nowhere")),
    { page: "sequence/one" }, { page: 3, levels: {} }, { page: "sequence/one", levels: { sequence: "expert" } }, { page: "sequence/one", levels: { elsewhere: "beginner" } },
    { page: "sequence/one", levels: {}, extra: 1 }, "sequence/one", null, [],
  ];
  for (const place of refused) await expect(save("sequence", place as LastPlace), JSON.stringify(place)).rejects.toThrow("markSection");
  expect(await savedPlace()).toEqual([]);
});

it("a learner sees only their own page, and can't write one past the app", async () => {
  await save("sequence", at("sequence/one"));
  const other = await enrolledLearner(db, "sums");
  try {
    const theirs = other.client.schema("learn").from("lesson_progress");
    expect((await theirs.select("last_place")).data).toEqual([]);
    expect((await learner.client.schema("learn").from("lesson_progress").update({ last_place: at("adding/two") }).eq("user_id", learner.id)).error).not.toBeNull();
    expect((await savedPlace())[0].last_place).toEqual(at("sequence/one"));
  } finally {
    await db.auth.admin.deleteUser(other.id);
  }
});
