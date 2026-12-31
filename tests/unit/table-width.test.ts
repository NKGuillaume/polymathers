import { expect, it } from "vitest";
import { FigureSchema } from "@/lib/content/figure";

const table = (head: string[], row: string[]) => FigureSchema.safeParse({ kind: "table", alt: "A table with one row, used to check how wide a table may be.", caption: "a table", head, rows: [row] });

it("refuses a table that a small phone can't show, and counts the longest word of a column, not its whole text", () => {
  expect(table(["Film", "Number", "Model", "Ana", "Miss²"], ["Crash", "2", "2.5", "5", "0.25"]).success).toBe(true);
  expect(table(["What it does", "Why it is there"], ["Many short words can wrap onto a new line", "so they fit"]).success).toBe(true);
  const wide = table(["Prediction", "Measurement", "Difference"], ["1", "2", "a-very-long-word"]);
  expect(wide.error?.issues[0].message).toMatch(/too wide for a small phone/);
});
