import type { EdgeKind, Graph, GraphNode } from "@/lib/concept-graph";

export type SentGraph = { isWhole: boolean; nodes: GraphNode[]; links: [fromIndex: number, toIndex: number, kind: EdgeKind][] };

export const isInPathways = (node: GraphNode, pathways: string[]) => node.pathways.some((slug) => pathways.includes(slug));

export function partOf(graph: Graph, pathways: string[]): Graph {
  const inside = new Set(graph.nodes.filter((node) => node.kind === "concept" && isInPathways(node, pathways)).map((node) => node.id));
  const kept = new Set(graph.nodes.filter((node) => node.kind !== "concept" || inside.has(node.id)).map((node) => node.id));
  for (const edge of graph.edges) {
    if (inside.has(edge.from)) kept.add(edge.to);
    if (inside.has(edge.to)) kept.add(edge.from);
  }
  return { nodes: graph.nodes.filter((node) => kept.has(node.id)), edges: graph.edges.filter((edge) => kept.has(edge.from) && kept.has(edge.to)) };
}

export function pack(graph: Graph, isWhole: boolean): SentGraph {
  const indexOf = new Map(graph.nodes.map((node, index) => [node.id, index]));
  return { isWhole, nodes: graph.nodes, links: graph.edges.map((edge) => [indexOf.get(edge.from)!, indexOf.get(edge.to)!, edge.kind]) };
}

export const unpack = ({ nodes, links }: SentGraph): Graph => ({
  nodes,
  edges: links.map(([fromIndex, toIndex, kind]) => ({ from: nodes[fromIndex].id, to: nodes[toIndex].id, kind })),
});
