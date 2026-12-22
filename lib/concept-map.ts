export type MapNode = { id: string; x: number; y: number };
export const NODE = { w: 172, h: 72, gapX: 20, gapY: 48 };

/** Lays concepts out in rows: each sits one row below its deepest prerequisite, near the ones it builds on. */
export function layout(ids: string[], prereqs: Record<string, string[]>): { nodes: MapNode[]; width: number; height: number } {
  const known = new Set(ids);
  const depth = new Map<string, number>();
  const depthOf = (id: string, path: Set<string>): number => {
    if (depth.has(id)) return depth.get(id)!;
    if (path.has(id)) return 0; // a cycle in the content: draw it rather than hang
    const own = (prereqs[id] ?? []).filter((p) => known.has(p));
    const d = own.length ? 1 + Math.max(...own.map((p) => depthOf(p, new Set(path).add(id)))) : 0;
    depth.set(id, d);
    return d;
  };
  ids.forEach((id) => depthOf(id, new Set()));
  const rows: string[][] = Array.from({ length: Math.max(0, ...depth.values()) + 1 }, () => []);
  for (const id of ids) rows[depth.get(id)!].push(id);
  const step = NODE.w + NODE.gapX;
  const width = Math.max(1, ...rows.map((r) => r.length)) * step - NODE.gapX;
  const x = new Map<string, number>();
  for (const row of rows) {
    const pull = (id: string) => {
      const xs = (prereqs[id] ?? []).flatMap((p) => x.get(p) ?? []);
      return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
    };
    const start = (width - (row.length * step - NODE.gapX)) / 2;
    row.map((id) => ({ id, p: pull(id) })).sort((a, b) => a.p - b.p).forEach(({ id }, i) => x.set(id, start + i * step));
  }
  return {
    nodes: ids.map((id) => ({ id, x: x.get(id)!, y: depth.get(id)! * (NODE.h + NODE.gapY) })),
    width,
    height: rows.length * (NODE.h + NODE.gapY) - NODE.gapY,
  };
}
