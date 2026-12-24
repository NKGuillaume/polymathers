import { masteryLevel, type ConceptState } from "@/lib/pks/level";

export type GraphNode = { id: string; kind: "subject" | "pathway" | "concept"; slug: string; name: string; subject: string; pathways: string[]; order: number; x: number; y: number; r: number };
export type EdgeKind = "needs" | "applies" | "part";
export type GraphEdge = { from: string; to: string; kind: EdgeKind };
export type Graph = { nodes: GraphNode[]; edges: GraphEdge[] };
export type Status = "new" | "progress" | "mastered" | "due";

export type GraphInput = {
  subjects: { slug: string; name: string }[];
  pathways: { slug: string; name: string; subject: string }[];
  concepts: { id: string; slug: string; name: string; subject: string; pathways: string[]; order: number }[];
  prereqs: Record<string, string[]>;
};

const TURN = Math.PI * (3 - Math.sqrt(5));
const STEP = 46;
const APART = 60;
const HUB = 60;
type Spot = { x: number; y: number };

function pack(circles: { id: string; r: number }[], gap: number): { at: Map<string, Spot>; r: number } {
  const placed: { x: number; y: number; r: number }[] = [];
  const at = new Map<string, Spot>();
  for (const c of circles) {
    for (let t = 0; ; t++) {
      const [d, a] = [14 * Math.sqrt(t), t * TURN];
      const [x, y] = [d * Math.cos(a), d * Math.sin(a)];
      if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + c.r + gap)) continue;
      placed.push({ x, y, r: c.r });
      at.set(c.id, { x, y });
      break;
    }
  }
  return { at, r: Math.max(0, ...placed.map((p) => Math.hypot(p.x, p.y) + p.r)) };
}

const biggestFirst = <T extends { id: string; r: number }>(xs: T[]) => xs.toSorted((a, b) => b.r - a.r || (a.id < b.id ? -1 : 1));

export function buildGraph({ subjects, pathways, concepts, prereqs }: GraphInput): Graph {
  const home = (c: GraphInput["concepts"][number]) => c.pathways[0];
  const inside = Map.groupBy(concepts, home);
  const radius = (slug: string) => HUB + STEP * Math.sqrt(inside.get(slug)?.length ?? 0);
  const fields = subjects.flatMap((s) => {
    const own = pathways.filter((p) => p.subject === s.slug);
    return own.length ? [{ id: s.slug, ...pack([{ id: "", r: 70 }, ...biggestFirst(own.map((p) => ({ id: p.slug, r: radius(p.slug) })))], 30) }] : [];
  });
  const world = pack(biggestFirst(fields), 90).at;

  const centre = new Map<string, Spot>();
  for (const f of fields) for (const [p, spot] of f.at) centre.set(p || `subject:${f.id}`, { x: world.get(f.id)!.x + spot.x, y: world.get(f.id)!.y + spot.y });

  const spots = new Map<string, Spot>();
  for (const [p, own] of inside)
    own.toSorted((a, b) => a.order - b.order || (a.id < b.id ? -1 : 1)).forEach((c, i) => {
      const [d, a, o] = [HUB + STEP * Math.sqrt(i), i * TURN, centre.get(p)!];
      spots.set(c.id, { x: o.x + d * Math.cos(a), y: o.y + d * Math.sin(a) });
    });

  const by = new Map(concepts.map((c) => [c.id, c]));
  const links = concepts.flatMap((c) => (prereqs[c.id] ?? []).flatMap((p) => (by.has(p) && p !== c.id ? [{ from: p, to: c.id, near: home(by.get(p)!) === home(c) }] : [])));
  for (let round = 0; round < 90; round++) {
    for (const l of links) {
      const [a, b] = [spots.get(l.from)!, spots.get(l.to)!];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const pull = l.near ? (0.05 * (d - 70)) / d : 1.2 / d;
      a.x += (b.x - a.x) * pull; a.y += (b.y - a.y) * pull;
      b.x -= (b.x - a.x) * pull; b.y -= (b.y - a.y) * pull;
    }
    for (const c of concepts) {
      const s = spots.get(c.id)!;
      for (const p of c.pathways) {
        const o = centre.get(p)!;
        s.x += ((o.x - s.x) * 0.02) / c.pathways.length;
        s.y += ((o.y - s.y) * 0.02) / c.pathways.length;
      }
    }
    settle([...spots.values()], [...centre.values()]);
  }
  for (let round = 0; round < 60; round++) settle([...spots.values()], [...centre.values()]);

  const degree = new Map<string, number>();
  for (const l of links) for (const id of [l.from, l.to]) degree.set(id, (degree.get(id) ?? 0) + 1);
  return {
    nodes: [
      ...fields.map((f): GraphNode => ({ id: `subject:${f.id}`, kind: "subject", slug: f.id, name: subjects.find((s) => s.slug === f.id)!.name, subject: f.id, pathways: pathways.filter((p) => p.subject === f.id).map((p) => p.slug), order: 0, ...centre.get(`subject:${f.id}`)!, r: 30 })),
      ...pathways.map((p): GraphNode => ({ id: `pathway:${p.slug}`, kind: "pathway", slug: p.slug, name: p.name, subject: p.subject, pathways: [p.slug], order: 0, ...centre.get(p.slug)!, r: 17 })),
      ...concepts.map((c): GraphNode => ({ ...c, kind: "concept", ...spots.get(c.id)!, r: 7 + Math.min(8, 2 * Math.sqrt(degree.get(c.id) ?? 0)) })),
    ].map((n) => ({ ...n, x: Math.round(n.x), y: Math.round(n.y), r: Math.round(n.r) })),
    edges: [
      ...links.map((l): GraphEdge => ({ from: l.from, to: l.to, kind: by.get(l.from)!.subject === by.get(l.to)!.subject ? "needs" : "applies" })),
      ...pathways.map((p): GraphEdge => ({ from: `subject:${p.subject}`, to: `pathway:${p.slug}`, kind: "part" })),
      ...concepts.flatMap((c) => c.pathways.map((p): GraphEdge => ({ from: `pathway:${p}`, to: c.id, kind: "part" }))),
    ],
  };
}

function settle(moving: Spot[], fixed: Spot[]) {
  const cells = Map.groupBy(moving, (s) => `${Math.floor(s.x / APART)} ${Math.floor(s.y / APART)}`);
  for (const a of moving) {
    const [cx, cy] = [Math.floor(a.x / APART), Math.floor(a.y / APART)];
    for (let i = cx - 1; i <= cx + 1; i++)
      for (let j = cy - 1; j <= cy + 1; j++)
        for (const b of cells.get(`${i} ${j}`) ?? []) {
          if (a === b) continue;
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d >= APART) continue;
          const push = (APART - d) / 2 / (d || 1);
          const [x, y] = d ? [(b.x - a.x) * push, (b.y - a.y) * push] : [APART / 2, 0];
          a.x -= x; a.y -= y;
          b.x += x; b.y += y;
        }
    for (const o of fixed) {
      const d = Math.hypot(a.x - o.x, a.y - o.y) || 1;
      if (d < HUB) { a.x += ((a.x - o.x) / d) * (HUB - d); a.y += ((a.y - o.y) / d) * (HUB - d); }
    }
  }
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
