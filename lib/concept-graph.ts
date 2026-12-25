import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY } from "d3-force";
import { masteryLevel, type ConceptState } from "@/lib/pks/level";

export type GraphNode = { id: string; kind: "subject" | "pathway" | "concept"; slug: string; name: string; subject: string; pathways: string[]; order: number; x: number; y: number; r: number };
export type EdgeKind = "needs" | "applies" | "related" | "part";
export type GraphEdge = { from: string; to: string; kind: EdgeKind };
export type Graph = { nodes: GraphNode[]; edges: GraphEdge[] };
export type Status = "new" | "progress" | "mastered" | "due";

export type GraphInput = {
  subjects: { slug: string; name: string }[];
  pathways: { slug: string; name: string; subject: string }[];
  concepts: { id: string; slug: string; name: string; subject: string; pathways: string[]; order: number }[];
  prereqs: Record<string, string[]>;
  related?: [string, string][];
};

const TURN = Math.PI * (3 - Math.sqrt(5));
const PUSH = { subject: -900, pathway: -500, concept: -90 };
const TICKS = 150;
const byId = (n: { id: string }) => n.id;

export function buildGraph({ subjects, pathways, concepts, prereqs, related = [] }: GraphInput): Graph {
  const by = new Map(concepts.map((c) => [c.id, c]));
  const used = subjects.filter((s) => pathways.some((p) => p.subject === s.slug));
  const edges: GraphEdge[] = [
    ...concepts.flatMap((c) => (prereqs[c.id] ?? []).flatMap((id): GraphEdge[] => {
      const before = by.get(id);
      return before && id !== c.id ? [{ from: id, to: c.id, kind: before.subject === c.subject ? "needs" : "applies" }] : [];
    })),
    ...related.filter(([a, b]) => by.has(a) && by.has(b)).map(([from, to]): GraphEdge => ({ from, to, kind: "related" })),
    ...pathways.map((p): GraphEdge => ({ from: `subject:${p.subject}`, to: `pathway:${p.slug}`, kind: "part" })),
    ...concepts.flatMap((c) => c.pathways.map((p): GraphEdge => ({ from: `pathway:${p}`, to: c.id, kind: "part" }))),
  ];
  const degree = new Map<string, number>();
  for (const e of edges) for (const id of [e.from, e.to]) degree.set(id, (degree.get(id) ?? 0) + 1);

  const homes = used.flatMap((s) => pathways.filter((p) => p.subject === s.slug));
  const start = new Map(homes.map((p, i) => {
    const turn = (i / homes.length) * Math.PI * 2;
    return [p.slug, { x: 900 * Math.cos(turn), y: 900 * Math.sin(turn) }];
  }));
  const size = (id: string, least: number, most: number) => Math.min(most, least + 2.6 * Math.sqrt(degree.get(id) ?? 0));
  const nodes: GraphNode[] = [
    ...used.map((s): GraphNode => {
      const own = homes.filter((p) => p.subject === s.slug);
      const middle = (axis: "x" | "y") => own.reduce((sum, p) => sum + start.get(p.slug)![axis], 0) / own.length;
      return { id: `subject:${s.slug}`, kind: "subject", slug: s.slug, name: s.name, subject: s.slug, pathways: own.map((p) => p.slug), order: 0, x: middle("x"), y: middle("y"), r: 34 };
    }),
    ...homes.map((p): GraphNode => ({ id: `pathway:${p.slug}`, kind: "pathway", slug: p.slug, name: p.name, subject: p.subject, pathways: [p.slug], order: 0, ...start.get(p.slug)!, r: size(`pathway:${p.slug}`, 12, 30) })),
    ...concepts.map((c, i): GraphNode => {
      const home = start.get(c.pathways[0])!;
      return { ...c, kind: "concept", x: home.x + 60 * Math.cos(i * TURN), y: home.y + 60 * Math.sin(i * TURN), r: size(c.id, 4, 18) };
    }),
  ];

  const kind = new Map(nodes.map((n) => [n.id, n.kind]));
  const crossesPathways = (e: GraphEdge) => !by.get(e.to)?.pathways.some((p) => by.get(e.from)?.pathways.includes(p));
  const springs = edges.map((e) => {
    if (kind.get(e.from) === "subject") return { source: e.from, target: e.to, length: 150, pull: 0.25 };
    if (e.kind === "part") return { source: e.from, target: e.to, length: 70, pull: 0.3 / by.get(e.to)!.pathways.length };
    return crossesPathways(e) ? { source: e.from, target: e.to, length: 200, pull: 0.02 } : { source: e.from, target: e.to, length: 45, pull: 0.25 };
  });
  forceSimulation(nodes)
    .alphaDecay(1 - 0.001 ** (1 / TICKS))
    .force("push", forceManyBody<GraphNode>().strength((n) => PUSH[n.kind]))
    .force("pull", forceLink<GraphNode, (typeof springs)[number]>(springs).id(byId).distance((l) => l.length).strength((l) => l.pull))
    .force("apart", forceCollide<GraphNode>((n) => n.r + (n.kind === "concept" ? 9 : 16)))
    .force("x", forceX(0).strength(0.03))
    .force("y", forceY(0).strength(0.04))
    .stop()
    .tick(TICKS);

  return { nodes: nodes.map(({ id, kind, slug, name, subject, pathways, order, x, y, r }) => ({ id, kind, slug, name, subject, pathways, order, x: Math.round(x), y: Math.round(y), r: Math.round(r) })), edges };
}

export function statusOf(s: ConceptState | undefined, now: Date): Status {
  const level = masteryLevel(s);
  if (level === "New") return "new";
  if (s!.due && Date.parse(s!.due) <= now.getTime()) return "due";
  return level === "Mastered" ? "mastered" : "progress";
}

export const needsPractice = (s: ConceptState | undefined, now: Date) => masteryLevel(s) === "Learning" || statusOf(s, now) === "due";

export function readyToLearn(concepts: string[], prereqs: Record<string, string[]>, status: Record<string, Status>): Set<string> {
  const known = new Set(concepts);
  const isNew = (id: string) => (status[id] ?? "new") === "new";
  return new Set(concepts.filter((id) => isNew(id) && (prereqs[id] ?? []).every((p) => !known.has(p) || !isNew(p))));
}

export function searchConcepts<Concept extends { name: string; subject: string }>(concepts: Concept[], searchText: string, hiddenSubjects: string[]) {
  const wanted = searchText.trim().toLowerCase();
  const matches = concepts.filter((concept) => concept.name.toLowerCase().includes(wanted));
  const isHidden = (concept: Concept) => hiddenSubjects.includes(concept.subject);
  return { listed: matches.filter((concept) => !isHidden(concept)), hidden: matches.filter(isHidden) };
}

export type Tie = { id: string; edge: GraphEdge };

export function tiesOf(id: string, edges: GraphEdge[]): Tie[] {
  return edges.flatMap((edge) => (edge.from === id ? [{ id: edge.to, edge }] : edge.to === id ? [{ id: edge.from, edge }] : []));
}

export function shownNodes(graph: Graph, wanted: (concept: GraphNode) => boolean, selected: string | null): Set<string> {
  const shown = new Set(graph.nodes.filter((n) => n.kind === "concept" && wanted(n)).map((n) => n.id));
  for (const n of graph.nodes) {
    if (n.kind === "concept" && shown.has(n.id)) {
      for (const p of n.pathways) shown.add(`pathway:${p}`);
    }
  }
  const pathways = graph.nodes.filter((n) => n.kind === "pathway" && shown.has(n.id));
  if (pathways.length > 1) for (const p of pathways) shown.add(`subject:${p.subject}`);
  if (selected) for (const id of [selected, ...tiesOf(selected, graph.edges).map((t) => t.id)]) shown.add(id);
  return shown;
}
