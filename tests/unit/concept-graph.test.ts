import { describe, expect, it } from "vitest";
import { buildGraph, needsPractice, readyToLearn, searchConcepts, shownNodes, statusOf, type GraphInput } from "@/lib/concept-graph";
import { allRows } from "@/lib/supabase/all";

const big = (): GraphInput => {
  const subjects = ["s0", "s1", "s2"].map((slug) => ({ slug, name: slug }));
  const pathways = Array.from({ length: 12 }, (_, i) => ({ slug: `p${i}`, name: `P${i}`, subject: `s${i % 3}` }));
  const concepts = Array.from({ length: 600 }, (_, i) => ({ id: `c${i}`, slug: `c${i}`, name: `C${i}`, subject: `s${(i % 12) % 3}`, pathways: i % 50 ? [`p${i % 12}`] : [`p${i % 12}`, `p${(i + 1) % 12}`], order: i }));
  const prereqs = Object.fromEntries(concepts.map((c, i) => [c.id, [`c${(i * 7) % 600}`, `c${Math.max(0, i - 12)}`]]));
  return { subjects, pathways, concepts, prereqs };
};

describe("concept graph", () => {
  it("separates search results in hidden subjects from the ones to list", () => {
    const concepts = [{ name: "Limit", subject: "mathematics" }, { name: "Rate limit", subject: "systems" }, { name: "Queue", subject: "systems" }];
    const [limit, rateLimit] = concepts;
    expect(searchConcepts(concepts, " LIMIT ", ["systems"])).toEqual({ listed: [limit], hidden: [rateLimit] });
    expect(searchConcepts(concepts, "rate", ["systems"])).toEqual({ listed: [], hidden: [rateLimit] });
    expect(searchConcepts(concepts, "", ["systems"]).listed).toEqual([limit]);
  });
  it("shows every concept once, apart from the others, in the same place every time", () => {
    const g = buildGraph(big());
    const concepts = g.nodes.filter((n) => n.kind === "concept");
    expect(new Set(concepts.map((n) => n.id)).size).toBe(600);
    expect(concepts).toHaveLength(600);
    let closest = Infinity;
    concepts.forEach((a, i) => concepts.slice(i + 1).forEach((b) => (closest = Math.min(closest, Math.hypot(a.x - b.x, a.y - b.y)))));
    expect(closest).toBeGreaterThan(30);
    expect(g.nodes.every((n) => Number.isFinite(n.x) && Number.isFinite(n.y))).toBe(true);
    expect(buildGraph(big())).toEqual(g);
  });
  it("gathers each concept around its own pathway, and draws well-linked ones bigger", () => {
    const input = big();
    input.prereqs = Object.fromEntries(input.concepts.slice(12).map((c, i) => [c.id, [`c${i % 12}`]]));
    const g = buildGraph(input);
    const hubs = g.nodes.filter((n) => n.kind === "pathway");
    const concepts = g.nodes.filter((n) => n.kind === "concept" && n.pathways.length === 1);
    const nearest = (c: { x: number; y: number }) => hubs.toSorted((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0].slug;
    expect(concepts.filter((c) => nearest(c) === c.pathways[0]).length / concepts.length).toBeGreaterThan(0.95);
    const r = (id: string) => g.nodes.find((n) => n.id === id)!.r;
    expect(r("c1")).toBeGreaterThan(r("c301"));
  });
  it("joins a shared concept to both pathways, and marks links into another subject", () => {
    const g = buildGraph({
      subjects: [{ slug: "a", name: "A" }, { slug: "b", name: "B" }, { slug: "empty", name: "E" }],
      pathways: [{ slug: "p", name: "P", subject: "a" }, { slug: "q", name: "Q", subject: "b" }],
      concepts: [
        { id: "x", slug: "x", name: "X", subject: "a", pathways: ["p", "q"], order: 1 },
        { id: "y", slug: "y", name: "Y", subject: "b", pathways: ["q"], order: 2 },
        { id: "z", slug: "z", name: "Z", subject: "b", pathways: ["q"], order: 3 },
      ],
      prereqs: { y: ["x"], z: ["y", "gone"], x: ["z"] },
    });
    expect(g.edges.filter((e) => e.kind === "part" && e.to === "x")).toHaveLength(2);
    expect(g.edges.filter((e) => e.kind !== "part").map((e) => `${e.from}${e.to} ${e.kind}`).sort()).toEqual(["xy applies", "yz needs", "zx applies"]);
    expect(g.nodes.filter((n) => n.kind === "subject")).toHaveLength(2);
  });
  it("a related link joins two concepts, and pulls their clusters closer", () => {
    const pair = (related: [string, string][]) => {
      const g = buildGraph({
        subjects: [{ slug: "a", name: "A" }, { slug: "b", name: "B" }],
        pathways: [{ slug: "p", name: "P", subject: "a" }, { slug: "q", name: "Q", subject: "b" }],
        concepts: [{ id: "x", slug: "x", name: "X", subject: "a", pathways: ["p"], order: 1 }, { id: "y", slug: "y", name: "Y", subject: "b", pathways: ["q"], order: 1 }],
        prereqs: {}, related,
      });
      const [x, y] = ["x", "y"].map((id) => g.nodes.find((n) => n.id === id)!);
      return { apart: Math.hypot(x.x - y.x, x.y - y.y), edges: g.edges.filter((e) => e.kind !== "part") };
    };
    expect(pair([["x", "y"], ["x", "gone"]]).edges).toEqual([{ from: "x", to: "y", kind: "related" }]);
    expect(pair([["x", "y"]]).apart).toBeLessThan(pair([]).apart);
  });

  it("one pathway shows its own concepts, and a selected one brings its links from outside", () => {
    const g = buildGraph({
      subjects: [{ slug: "a", name: "A" }],
      pathways: [{ slug: "p", name: "P", subject: "a" }, { slug: "q", name: "Q", subject: "a" }],
      concepts: [{ id: "x", slug: "x", name: "X", subject: "a", pathways: ["p"], order: 1 }, { id: "y", slug: "y", name: "Y", subject: "a", pathways: ["q"], order: 1 }, { id: "z", slug: "z", name: "Z", subject: "a", pathways: ["q"], order: 2 }],
      prereqs: { y: ["x"] },
    });
    const inP = (n: { pathways: string[] }) => n.pathways.includes("p");
    expect([...shownNodes(g, inP, null)].sort()).toEqual(["pathway:p", "x"]);
    expect([...shownNodes(g, inP, "x")].sort()).toEqual(["pathway:p", "x", "y"]);
    expect(shownNodes(g, () => true, null).has("subject:a")).toBe(true);
  });
  it("draws nothing for nothing", () => expect(buildGraph({ subjects: [], pathways: [], concepts: [], prereqs: {} })).toEqual({ nodes: [], edges: [] }));
});

it("status: due comes before mastered, and weak or due needs practice", () => {
  const now = new Date("2026-12-23T12:00:00Z");
  const s = (mastery: number, evidence_count: number, due: string | null) => ({ mastery, evidence_count, due });
  expect(statusOf(undefined, now)).toBe("new");
  expect(statusOf(s(0.9, 5, "2027-01-01T00:00:00Z"), now)).toBe("mastered");
  expect(statusOf(s(0.9, 5, "2026-12-01T00:00:00Z"), now)).toBe("due");
  expect(statusOf(s(0.7, 1, null), now)).toBe("progress");
  expect([needsPractice(s(0.4, 1, null), now), needsPractice(s(0.7, 1, null), now), needsPractice(undefined, now)]).toEqual([true, false, false]);
});

it("ready to learn: new, with everything before it met", () => {
  expect([...readyToLearn(["a", "b", "c", "d"], { b: ["a"], c: ["b"], d: ["elsewhere"] }, { a: "due" })]).toEqual(["b", "d"]);
});

it("reads past the thousand rows that one request returns", async () => {
  const all = Array.from({ length: 25 }, (_, i) => i);
  expect(await allRows("x", async (from, to) => ({ data: all.slice(from, to + 1), error: null }), 10)).toEqual(all);
  await expect(allRows("x", async () => ({ data: null, error: { message: "down" } }))).rejects.toThrow("x failed: down");
});
