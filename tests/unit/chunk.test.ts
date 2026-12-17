import { describe, expect, it } from "vitest";
import { chunkSection } from "@/lib/content/chunk";

describe("chunkSection", () => {
  it("keeps a $$ block whole, even with blank lines inside", () => {
    const md = "intro\n\n$$\na = b\n\nc = d\n$$\n\noutro";
    const chunks = chunkSection(md, 12);
    expect(chunks.some((c) => c.includes("a = b\n\nc = d"))).toBe(true);
    expect(chunks.every((c) => (c.match(/\$\$/g) ?? []).length % 2 === 0)).toBe(true);
  });
  it("never exceeds the limit unless a single block is bigger", () => {
    const para = "word ".repeat(100).trim();
    const md = Array.from({ length: 30 }, () => para).join("\n\n");
    const chunks = chunkSection(md);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.every((c) => c.length <= 3000)).toBe(true);
    expect(chunkSection("x".repeat(5000))).toHaveLength(1);
  });
  it("returns nothing for empty text", () => {
    expect(chunkSection("  \n\n ")).toEqual([]);
  });
});

import { readAll, readIn } from "@/lib/content/paginate";

describe("paginated reads", () => {
  const rows = Array.from({ length: 2500 }, (_, i) => ({ i }));
  const fake = async (from: number, to: number) => ({ data: rows.slice(from, to + 1), error: null });
  it("readAll collects every page", async () => {
    expect(await readAll(fake, "x")).toHaveLength(2500);
  });
  it("readIn batches id lists at 200 and pages each", async () => {
    const sizes: number[] = [];
    const out = await readIn(Array.from({ length: 450 }, (_, i) => String(i)), async (b, from, to) => { sizes.push(b.length); return fake(from, to); }, "x");
    expect(new Set(sizes)).toEqual(new Set([200, 50]));
    expect(out).toHaveLength(3 * 2500);
  });
  it("readAll surfaces errors", async () => {
    await expect(readAll(async () => ({ data: null, error: { message: "boom" } }), "x")).rejects.toThrow(/boom/);
  });
});
