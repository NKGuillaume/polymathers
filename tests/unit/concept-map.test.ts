import { describe, expect, it } from "vitest";
import { layout, NODE } from "@/lib/concept-map";

describe("concept map layout", () => {
  it("puts every concept below all of its prerequisites, with no overlaps", () => {
    const pre = { b: ["a"], c: ["a", "b"], d: ["a"], e: ["c", "d"], x: ["elsewhere"] };
    const { nodes, width, height } = layout(["a", "b", "c", "d", "e", "x"], pre);
    const at = Object.fromEntries(nodes.map((n) => [n.id, n]));
    for (const [id, ps] of Object.entries(pre)) for (const p of ps) if (at[p]) expect(at[id].y).toBeGreaterThan(at[p].y);
    expect(new Set(nodes.map((n) => `${n.x},${n.y}`)).size).toBe(nodes.length);
    for (const n of nodes) {
      expect(n.x).toBeGreaterThanOrEqual(0);
      expect(n.x + NODE.w).toBeLessThanOrEqual(width);
      expect(n.y + NODE.h).toBeLessThanOrEqual(height);
    }
  });
  it("draws a cycle instead of hanging, and an empty subject", () => {
    expect(layout(["a", "b"], { a: ["b"], b: ["a"] }).nodes).toHaveLength(2);
    expect(layout([], {}).nodes).toEqual([]);
  });
});
