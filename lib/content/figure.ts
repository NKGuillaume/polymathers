import { z } from "zod";
import { askProblems, askShape } from "./ask";
import { boardProblems, boardShape } from "./board";
import { cluesProblems, cluesShape } from "./clues";
import { crowdProblems, crowdShape } from "./crowd";
import { drawsProblems, drawsShape } from "./draws";
import { fitProblems, fitShape } from "./fit";
import { machineProblems, machineShape } from "./machine";
import { motionProblems, motionShape } from "./motion";
import { shadowProblems, shadowShape } from "./shadow";
import { sheetProblems, sheetShape } from "./sheet";
import { valuesProblems, valuesShape } from "./values";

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

const SMALLEST_FIGURE_WIDTH = 288;
const TABLE_LETTER_WIDTH = 8.8;
const TABLE_CELL_PADDING = 8;
const longestWord = (cell: string) => Math.max(...cell.replace(/\$[^$]*\$|[`*]/g, "").split(/[\s-]+/).map((word) => word.length));
const narrowestTable = (head: string[], rows: string[][]) =>
  head.reduce((width, title, column) => width + TABLE_CELL_PADDING + TABLE_LETTER_WIDTH * Math.max(...[title, ...rows.map((row) => row[column] ?? "")].map(longestWord)), 0);

const StillSchema = z
  .discriminatedUnion("kind", [
    z.strictObject({ ...base, kind: z.literal("flow"), steps: z.array(part).min(2).max(6), links: z.array(z.string()).optional(), loop: t.optional() }),
    z.strictObject({ ...base, kind: z.literal("compare"), columns: z.array(z.strictObject({ t, lines: z.array(t).min(1).max(6), mark })).min(2).max(3) }),
    z.strictObject({ ...base, kind: z.literal("layers"), layers: z.array(part).min(2).max(7) }),
    z.strictObject({ ...base, kind: z.literal("table"), head: z.array(z.string()).min(2).max(5), rows: z.array(z.array(z.string())).min(1).max(8), marks: z.array(point).optional() }),
    z.strictObject({
      ...base,
      kind: z.literal("cells"),
      rows: z.array(z.strictObject({ label: t.optional(), cells: z.array(z.string()).min(1).max(12), marks: z.array(z.number().int()).optional(), ghosts: z.array(z.number().int()).optional(), index: z.union([z.literal(true), z.array(z.string())]).optional(), note: t.optional() })).min(1).max(6),
    }),
    z.strictObject({
      ...base,
      kind: z.literal("graph"),
      height: z.number().min(30).max(130),
      nodes: z.array(z.strictObject({ id: t, x: z.number().min(0).max(100), y: z.number().min(0).max(130), t: z.string(), shape: z.enum(["box", "circle", "text"]).optional(), mark, ghost: z.boolean().optional() })).min(2).max(16),
      edges: z.array(z.strictObject({ a: t, b: t, t: t.optional(), dashed: z.boolean().optional(), both: z.boolean().optional(), plain: z.boolean().optional(), bend: z.number().min(-40).max(40).optional() })).max(24),
    }),
    z.strictObject({
      ...base,
      kind: z.literal("plot"),
      x: span,
      y: span,
      xlabel: t.optional(),
      ylabel: t.optional(),
      xticks: ticks,
      yticks: ticks,
      equal: z.boolean().optional(),
      axes: z.boolean().optional(),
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
    z.strictObject({ ...base, kind: z.literal("bars"), bars: z.array(z.strictObject({ t, v: z.number().min(0), s: t.optional(), mark })).min(2).max(8), unit: z.string().optional(), top: z.number().positive().optional() }),
    z.strictObject({
      ...base,
      kind: z.literal("sequence"),
      who: z.array(t).min(2).max(4),
      steps: z.array(z.union([z.strictObject({ a: z.number().int(), b: z.number().int(), t, dashed: z.boolean().optional(), lost: z.boolean().optional(), mark }), z.strictObject({ at: z.number().int(), note: t, mark })])).min(2).max(10),
    }),
    z.strictObject({ ...base, kind: z.literal("sets"), a: t, b: t, onlyA: z.string(), both: z.string(), onlyB: z.string(), outside: z.string().optional(), mark: z.enum(["onlyA", "both", "onlyB", "a", "b"]).optional() }),
    z.strictObject({ ...base, kind: z.literal("image"), src: z.string().regex(/^\/figures\/[a-z0-9-]+\.(jpg|png|webp)$/), width: z.number().int().positive(), height: z.number().int().positive(), credit: t, license: z.enum(["Public domain", "CC0", "CC BY 4.0", "CC BY-SA 4.0", "CC BY 3.0", "CC BY-SA 3.0", "CC BY 2.0", "CC BY-SA 2.0"]), source: z.url({ protocol: /^https$/ }) }),
  ])
  .superRefine((f, c) => {
    const bad = (message: string) => c.addIssue({ code: "custom", message });
    if (/[\u2013\u2014]/.test(JSON.stringify(f))) bad("no en or em dashes: use a comma, a full stop or \"to\"");
    if (f.kind !== "image" && /\b(black|white) (dot|line|box|bar|arrow|circle|part)/i.test(f.alt + f.caption)) bad("ink is black in the light theme and white in the dark one: say filled, hollow or highlighted");
    if (f.kind === "bars" && f.top && f.bars.some((b) => b.v > f.top!)) bad("a bar is longer than top");
    if (f.kind === "flow" && f.links && f.links.length !== f.steps.length - 1) bad("links needs one label for each gap (use an empty one)");
    if (f.kind === "table" && f.rows.some((r) => r.length !== f.head.length)) bad("each row needs as many cells as the head");
    if (f.kind === "table" && narrowestTable(f.head, f.rows) > SMALLEST_FIGURE_WIDTH) bad("the table is too wide for a small phone: use fewer columns or shorter words");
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
export type Still = z.infer<typeof StillSchema>;

const ExploreSchema = z
  .strictObject({
    ...base,
    kind: z.literal("explore"),
    control: t,
    start: z.number().int().min(0).default(0),
    frames: z.array(z.strictObject({ t, figure: StillSchema })).min(3).max(12),
  })
  .superRefine((f, c) => {
    const bad = (message: string) => c.addIssue({ code: "custom", message });
    if (/[\u2013\u2014]/.test(f.control + f.alt + f.caption + f.frames.map((x) => x.t).join())) bad("no en or em dashes: use a comma, a full stop or \"to\"");
    if (f.start >= f.frames.length) bad("start points past the last frame");
    if (new Set(f.frames.map((x) => x.figure.kind)).size > 1) bad("all frames must be the same kind of figure, so that only the change stands out");
    if (f.frames.some((x) => x.figure.kind === "image")) bad("frames are drawings, not pictures");
    const tops = f.frames.map((x) => (x.figure.kind === "bars" ? x.figure.top : 0));
    if (new Set(tops).size > 1 || tops.includes(undefined)) bad("bars in frames need the same top, or the scale would jump");
  });
const DASHES = /[\u2013\u2014]/;
const checked = <T>(problemsOf: (figure: T) => string[]) => (figure: T, c: z.RefinementCtx) => {
  const problems = problemsOf(figure);
  if (DASHES.test(JSON.stringify(figure))) problems.push("no en or em dashes: use a comma, a full stop or \"to\"");
  for (const message of problems) c.addIssue({ code: "custom", message });
};
const BoardSchema = z.strictObject({ ...base, kind: z.literal("board"), ...boardShape }).superRefine(checked(boardProblems));
const MachineSchema = z.strictObject({ ...base, kind: z.literal("machine"), ...machineShape }).superRefine(checked(machineProblems));
const MotionSchema = z.strictObject({ ...base, kind: z.literal("motion"), ...motionShape }).superRefine(checked(motionProblems));
const SheetSchema = z.strictObject({ ...base, kind: z.literal("sheet"), ...sheetShape }).superRefine(checked(sheetProblems));
const CluesSchema = z.strictObject({ ...base, kind: z.literal("clues"), ...cluesShape }).superRefine(checked(cluesProblems));
const ShadowSchema = z.strictObject({ ...base, kind: z.literal("shadow"), ...shadowShape }).superRefine(checked(shadowProblems));
const FitSchema = z.strictObject({ ...base, kind: z.literal("fit"), ...fitShape }).superRefine(checked(fitProblems));
const CrowdSchema = z.strictObject({ ...base, kind: z.literal("crowd"), ...crowdShape }).superRefine(checked(crowdProblems));
const ValuesSchema = z.strictObject({ ...base, kind: z.literal("values"), ...valuesShape }).superRefine(checked(valuesProblems));
const DrawsSchema = z.strictObject({ ...base, kind: z.literal("draws"), ...drawsShape }).superRefine(checked(drawsProblems));
const AskSchema = z.strictObject({ ...base, kind: z.literal("ask"), ...askShape }).superRefine(checked(askProblems));
export const FigureSchema = z.discriminatedUnion("kind", [StillSchema, ExploreSchema, BoardSchema, MachineSchema, MotionSchema, SheetSchema, CluesSchema, ShadowSchema, FitSchema, CrowdSchema, ValuesSchema, DrawsSchema, AskSchema]);
export type Figure = z.infer<typeof FigureSchema>;
export const FIGURES_UNPLACED = 2;
const FIGURES_MAX = 12;
export const FiguresSchema = z.array(FigureSchema).min(1).max(FIGURES_MAX);
