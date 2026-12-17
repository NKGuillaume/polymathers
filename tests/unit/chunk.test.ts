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
