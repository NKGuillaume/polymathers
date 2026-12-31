import { z } from "zod";
import { LEVELS, type Level, type Section } from "@/lib/content/schema";
import { lessonLevels, lessonSteps, pageOf } from "@/lib/content/steps";
import { PAGE_MAX_LENGTH } from "@/lib/lesson-page";

export const LastPlaceSchema = z.strictObject({ page: z.string().max(PAGE_MAX_LENGTH), levels: z.record(z.string(), z.enum(LEVELS)) });
export type LastPlace = z.infer<typeof LastPlaceSchema>;

export const readPlace = (saved: unknown): LastPlace | null => LastPlaceSchema.safeParse(saved).data ?? null;

export function levelsOfVisit(sections: Section[], today: Record<string, Level>, tasks: { slug: string; concept: string }[], last: LastPlace | null): Record<string, Level> {
  const kept = lessonLevels(sections, today, last?.levels);
  const [firstPage] = lessonSteps(sections, kept, tasks).map(pageOf);
  return last && last.page !== firstPage ? kept : lessonLevels(sections, today);
}
