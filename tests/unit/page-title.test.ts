import { beforeEach, describe, expect, it, vi } from "vitest";

const fakeDb = vi.hoisted(() => ({ titles: {} as Record<string, string>, error: null as { message: string } | null, lookups: 0, isSignInDown: false }));
vi.mock("@/lib/supabase/server", () => {
  const filter = (slug = ""): object => ({
    eq: (column: string, value: string) => filter(column === "slug" ? value : slug),
    maybeSingle: async () => {
      fakeDb.lookups += 1;
      return { data: !fakeDb.error && fakeDb.titles[slug] ? { title: fakeDb.titles[slug] } : null, error: fakeDb.error };
    },
  });
  const getUser = async () => (fakeDb.isSignInDown ? { data: { user: null }, error: { status: 503, message: "down" } } : { data: { user: { id: "u1" } }, error: null });
  return { serverClient: async () => ({ auth: { getUser }, schema: () => ({ from: () => ({ select: () => filter() }) }) }) };
});

import { lessonTabTitle, pathwayTabTitle } from "@/lib/page-title";

beforeEach(() => {
  fakeDb.titles = { averages: "Averages", "linear-algebra": "Linear Algebra" };
  fakeDb.error = null;
  fakeDb.lookups = 0;
  fakeDb.isSignInDown = false;
});

describe("browser tab names", () => {
  it("starts with the lesson's own title, then says which screen it is", async () => {
    expect(await lessonTabTitle("averages")).toBe("Averages · Polymathers");
    expect(await lessonTabTitle("averages", "checkpoint")).toBe("Averages, checkpoint · Polymathers");
    expect(await lessonTabTitle("averages", "full version")).toBe("Averages, full version · Polymathers");
    expect(await pathwayTabTitle("linear-algebra")).toBe("Linear Algebra · Polymathers");
  });
  it("falls back to a plain name when the title can't be read, so the page still opens", async () => {
    expect(await lessonTabTitle("unknown")).toBe("Lesson · Polymathers");
    vi.spyOn(console, "error").mockImplementation(() => {});
    fakeDb.error = { message: "database is down" };
    expect(await lessonTabTitle("averages")).toBe("Lesson · Polymathers");
    expect(await pathwayTabTitle("linear-algebra")).toBe("Pathway · Polymathers");
  });
  it("doesn't start a read that would wait on a sign-in service that is down", async () => {
    fakeDb.isSignInDown = true;
    expect(await lessonTabTitle("averages")).toBe("Lesson · Polymathers");
    expect(fakeDb.lookups).toBe(0);
  });
  it("never sends an endless address to the database", async () => {
    expect(await lessonTabTitle("a".repeat(201))).toBe("Lesson · Polymathers");
    expect(fakeDb.lookups).toBe(0);
  });
});
