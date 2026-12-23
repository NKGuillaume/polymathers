import { z } from "zod";

// A figure is data, never markup: components/lesson/Figure.tsx draws it in the house style, in both themes, at phone width.
// t: the label, n: a smaller note, mark: the one thing the figure is about (yellow). "|" starts a new line in the drawn kinds.
const t = z.string().min(1);
const mark = z.boolean().optional();
const part = z.strictObject({ t, n: t.optional(), mark });
const point = z.tuple([z.number(), z.number()]);
const span = point.refine(([a, b]) => a < b, "the range must rise");
const ticks = z.array(z.union([z.number(), z.tuple([z.number(), z.string()])])).max(9).optional();
const base = {
  alt: z.string().min(40, "alt must describe the figure for somebody who cannot see it"),
  caption: z.string().min(1).max(220),
};

export const FigureSchema = z
  .discriminatedUnion("kind", [
    /** steps from top to bottom; links[i] is the label between step i and i+1; loop: the label of a way back to the first */
    z.strictObject({ ...base, kind: z.literal("flow"), steps: z.array(part).min(2).max(6), links: z.array(z.string()).optional(), loop: t.optional() }),
    /** two or three things side by side */
    z.strictObject({ ...base, kind: z.literal("compare"), columns: z.array(z.strictObject({ t, lines: z.array(t).min(1).max(6), mark })).min(2).max(3) }),
    /** a stack, the first layer on top */
    z.strictObject({ ...base, kind: z.literal("layers"), layers: z.array(part).min(2).max(7) }),
    z.strictObject({ ...base, kind: z.literal("table"), head: z.array(z.string()).min(2).max(5), rows: z.array(z.array(z.string())).min(1).max(8), marks: z.array(point).optional() }), // marks: [row, column]
    /** rows of boxes: memory, bits, lists. index: true numbers them from 0 */
    z.strictObject({
      ...base,
      kind: z.literal("cells"),
      rows: z.array(z.strictObject({ label: t.optional(), cells: z.array(z.string()).min(1).max(12), marks: z.array(z.number().int()).optional(), ghosts: z.array(z.number().int()).optional(), index: z.union([z.literal(true), z.array(z.string())]).optional(), note: t.optional() })).min(1).max(6),
    }),
    /** things and links: trees, networks, states. x runs from 0 to 100, y downwards from 0 to height */
    z.strictObject({
      ...base,
      kind: z.literal("graph"),
      height: z.number().min(30).max(130),
      nodes: z.array(z.strictObject({ id: t, x: z.number().min(0).max(100), y: z.number().min(0).max(130), t: z.string(), shape: z.enum(["box", "circle", "text"]).optional(), mark, ghost: z.boolean().optional() })).min(2).max(16),
      edges: z.array(z.strictObject({ a: t, b: t, t: t.optional(), dashed: z.boolean().optional(), both: z.boolean().optional(), plain: z.boolean().optional(), bend: z.number().min(-40).max(40).optional() })).max(24), // plain: no arrowhead; bend: curves the line sideways
    }),
    /** axes with lines, areas, dots, arrows and labels, in the units of the axes */
    z.strictObject({
      ...base,
      kind: z.literal("plot"),
      x: span,
      y: span,
      xlabel: t.optional(),
      ylabel: t.optional(),
      xticks: ticks,
      yticks: ticks,
      equal: z.boolean().optional(), // the same scale on both axes
      axes: z.boolean().optional(), // false: no axes at all
      marks: z
        .array(
          z.union([
            z.strictObject({ line: z.array(point).min(2).max(200), t: t.optional(), at: point.optional(), dashed: z.boolean().optional(), mark }),
            z.strictObject({ area: z.array(point).min(3).max(200), t: t.optional(), at: point.optional(), mark }),
            z.strictObject({ dots: z.array(point).min(1).max(80), hollow: z.boolean().optional(), mark, t: t.optional(), at: point.optional() }),
            z.strictObject({ arrow: z.tuple([point, point]), t: t.optional(), at: point.optional(), dashed: z.boolean().optional(), mark }),
            z.strictObject({ text: t, at: point }),
          ]),
        )
        .min(1)
        .max(24),
    }),
    /** amounts; s is the printed value when it is not just v */
    z.strictObject({ ...base, kind: z.literal("bars"), bars: z.array(z.strictObject({ t, v: z.number().min(0), s: t.optional(), mark })).min(2).max(8), unit: z.string().optional() }),
    /** who sends what to whom, time running down. lost: the message never arrives */
    z.strictObject({
      ...base,
      kind: z.literal("sequence"),
      who: z.array(t).min(2).max(4),
      steps: z.array(z.union([z.strictObject({ a: z.number().int(), b: z.number().int(), t, dashed: z.boolean().optional(), lost: z.boolean().optional(), mark }), z.strictObject({ at: z.number().int(), note: t, mark })])).min(2).max(10),
    }),
    /** two overlapping sets */
    z.strictObject({ ...base, kind: z.literal("sets"), a: t, b: t, onlyA: z.string(), both: z.string(), onlyB: z.string(), outside: z.string().optional(), mark: z.enum(["onlyA", "both", "onlyB", "a", "b"]).optional() }),
    /** a picture kept in public/figures, with its maker and licence */
    z.strictObject({ ...base, kind: z.literal("image"), src: z.string().regex(/^\/figures\/[a-z0-9-]+\.(jpg|png|webp)$/), width: z.number().int().positive(), height: z.number().int().positive(), credit: t, license: z.enum(["Public domain", "CC0", "CC BY 4.0", "CC BY-SA 4.0", "CC BY 3.0", "CC BY-SA 3.0", "CC BY 2.0", "CC BY-SA 2.0"]), source: z.url({ protocol: /^https$/ }) }),
  ])
  .superRefine((f, c) => {
    const bad = (message: string) => c.addIssue({ code: "custom", message });
    if (/[\u2013\u2014]/.test(JSON.stringify(f))) bad("no en or em dashes: use a comma, a full stop or \"to\"");
    if (f.kind !== "image" && /\b(black|white) (dot|line|box|bar|arrow|circle|part)/i.test(f.alt + f.caption)) bad("ink is black in the light theme and white in the dark one: say filled, hollow or yellow");
    if (f.kind === "flow" && f.links && f.links.length !== f.steps.length - 1) bad("links needs one label for each gap (use an empty one)");
    if (f.kind === "table" && f.rows.some((r) => r.length !== f.head.length)) bad("each row needs as many cells as the head");
    if (f.kind === "table" && f.marks?.some(([r, k]) => f.rows[r]?.[k] === undefined)) bad("a mark points outside the table");
    if (f.kind === "cells" && f.rows.some((r) => [...(r.marks ?? []), ...(r.ghosts ?? [])].some((i) => i < 0 || i >= r.cells.length))) bad("a mark points outside the row");
    if (f.kind === "cells" && f.rows.some((r) => Array.isArray(r.index) && r.index.length !== r.cells.length)) bad("index needs one label for each cell");
    if (f.kind === "graph") {
      const ids = new Set(f.nodes.map((n) => n.id));
      if (ids.size !== f.nodes.length) bad("node ids must differ");
      for (const e of f.edges) if (!ids.has(e.a) || !ids.has(e.b) || e.a === e.b) bad(`edge ${e.a} to ${e.b} needs two known nodes`);
      if (f.nodes.some((n) => n.y > f.height)) bad("a node lies below the figure");
    }
    if (f.kind === "sequence") for (const s of f.steps) if (("at" in s ? [s.at] : [s.a, s.b]).some((i) => i < 0 || i >= f.who.length) || (!("at" in s) && s.a === s.b)) bad("a step names somebody who is not there");
  });
export type Figure = z.infer<typeof FigureSchema>;
/** the figures of one idea: a diagram, a picture, or both */
export const FiguresSchema = z.array(FigureSchema).min(1).max(2);
