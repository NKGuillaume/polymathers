import { z } from "zod";

const words = z.string().regex(/\S/, "must not be blank");
const LONGEST_SIDE = 5;
const labels = z.array(words).min(2).max(LONGEST_SIDE);
const CellSchema = z.tuple([z.number().int().min(0), z.number().int().min(0)]);
export type Cell = z.infer<typeof CellSchema>;

export const sheetShape = {
  name: z.string().regex(/^[a-z_]+$/, "the name is used in code"),
  rows: labels,
  columns: labels,
  cells: z.array(z.array(z.number())),
  tasks: z.array(z.strictObject({ t: words, goal: z.strictObject({ cell: CellSchema, isFlipped: z.boolean() }), done: words })).min(1).max(3),
  hints: z.array(words).min(1).max(3),
};
export const SheetPartsSchema = z.strictObject(sheetShape);
export type Sheet = z.infer<typeof SheetPartsSchema>;

export function sheetProblems({ rows, columns, cells, tasks }: Sheet): string[] {
  const problems: string[] = [];
  if ([rows, columns].some((names) => new Set(names).size !== names.length)) problems.push("two rows or two columns share a name");
  if (cells.length !== rows.length || cells.some((row) => row.length !== columns.length)) problems.push("the cells don't fit the rows and columns");
  if (tasks.some(({ goal: { cell: [row, column] } }) => row >= rows.length || column >= columns.length)) problems.push("a goal names a cell that is not there");
  return problems;
}
