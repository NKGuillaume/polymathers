import { describe, expect, it } from "vitest";
import { buildGraph, shownNodes, tiesOf, type Graph } from "@/lib/concept-graph";
import { isInPathways, pack, partOf, unpack } from "@/lib/graph-part";

const PATHWAYS = 12;
const CONCEPTS = 600;
const subjects = ["s0", "s1", "s2"].map((slug) => ({ slug, name: slug }));
const pathways = Array.from({ length: PATHWAYS }, (_, i) => ({ slug: `p${i}`, name: `P${i}`, subject: `s${i % 3}` }));
const concepts = Array.from({ length: CONCEPTS }, (_, i) => ({
  id: `c${i}`, slug: `c${i}`, name: `C${i}`, subject: `s${(i % PATHWAYS) % 3}`, order: i,
  pathways: i % 50 ? [`p${i % PATHWAYS}`] : [`p${i % PATHWAYS}`, `p${(i + 1) % PATHWAYS}`],
}));
const prereqs = Object.fromEntries(concepts.map((c, i) => [c.id, [`c${(i * 7) % CONCEPTS}`, `c${Math.max(0, i - PATHWAYS)}`]]));
const whole = buildGraph({ subjects, pathways, concepts, prereqs, related: [["c1", "c2"], ["c13", "c300"]] });

const drawn = (graph: Graph, view: string[], selected: string | null) => {
  const shown = shownNodes(graph, (concept) => isInPathways(concept, view), selected);
  const lines = graph.edges.filter((edge) => shown.has(edge.from) && shown.has(edge.to)).map((edge) => `${edge.from} ${edge.kind} ${edge.to}`);
  return { shown: [...shown].sort(), lines: lines.sort() };
};

describe("the part of the graph that one view needs", () => {
  it.each([[["p1"]], [["p0", "p5"]]])("draws exactly what the whole graph would for %j, whatever is selected", (view) => {
    const part = partOf(whole, view);
    expect(drawn(part, view, null)).toEqual(drawn(whole, view, null));
    for (const concept of whole.nodes.filter((node) => node.kind === "concept" && isInPathways(node, view))) {
      expect(drawn(part, view, concept.id)).toEqual(drawn(whole, view, concept.id));
      expect(tiesOf(concept.id, part.edges)).toEqual(tiesOf(concept.id, whole.edges));
    }
  });
  it("lists every pathway under its subject", () => {
    const part = partOf(whole, ["p1"]);
    expect(tiesOf("subject:s0", part.edges)).toEqual(tiesOf("subject:s0", whole.edges));
  });
  it("leaves most of the graph behind, and sends no concept to a learner with no pathway", () => {
    expect(partOf(whole, ["p1"]).nodes.length).toBeLessThan(whole.nodes.length / 2);
    expect(partOf(whole, []).nodes.filter((node) => node.kind === "concept")).toEqual([]);
  });
});

it("comes out of the parcel as it went in, in a much smaller parcel", () => {
  const parcel = pack(whole, true);
  expect(unpack(JSON.parse(JSON.stringify(parcel)))).toEqual(whole);
  expect(JSON.stringify(parcel.links).length).toBeLessThan(JSON.stringify(whole.edges).length / 2);
});
