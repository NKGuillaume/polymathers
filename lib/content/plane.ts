import { z } from "zod";
import { acrossPicture, type Point } from "@/lib/plane";

const words = z.string().regex(/\S/, "must not be blank");
export const PointSchema = z.tuple([z.number(), z.number()]);

const range = z.tuple([z.number().int(), z.number().int()]).refine(([low, high]) => low <= 0 && high >= 0 && high - low >= 4, "a range must hold 0 and be at least 4 wide");
export const TONES = ["plain", "active", "wrong", "good", "quiet"] as const;
export type Tone = (typeof TONES)[number];

export const ColumnsSchema = z.tuple([PointSchema, PointSchema]);

export const PlaneSchema = z
  .strictObject({
    x: range,
    y: range,
    names: z.tuple([words, words]).optional(),
    arrows: z.array(z.strictObject({ at: PointSchema, from: PointSchema.optional(), t: words.optional(), tone: z.enum(TONES).optional() })).max(6).default([]),
    stars: z.array(z.strictObject({ at: PointSchema, t: words.optional() })).max(5).default([]),
    trails: z.array(z.tuple([PointSchema, PointSchema])).max(4).default([]),
    lines: z.array(z.strictObject({ x: z.number(), y: z.number(), is: z.number(), t: words.optional(), tone: z.enum(TONES).optional() }).refine((line) => line.x !== 0 || line.y !== 0, "a line needs an across or an up")).max(3).optional(),
    machine: z.strictObject({ columns: ColumnsSchema, shift: PointSchema.optional(), shape: z.enum(["poster", "square", "none"]).default("none") }).optional(),
  })
  .superRefine((plane, ctx) => {
    const isOutside = ([x, y]: Point) => x < plane.x[0] || x > plane.x[1] || y < plane.y[0] || y > plane.y[1];
    const points = [...plane.arrows.flatMap((arrow) => [arrow.at, arrow.from ?? [0, 0]]), ...plane.stars.map((star) => star.at)] as Point[];
    for (const point of points) if (isOutside(point)) ctx.addIssue({ code: "custom", message: `[${point}] lies outside the picture` });
    for (const line of plane.lines ?? []) if (!acrossPicture(plane, line)) ctx.addIssue({ code: "custom", message: `the line ${line.x}x + ${line.y}y = ${line.is} misses the picture` });
  });
export type Plane = z.infer<typeof PlaneSchema>;
