export type AnswerRecord = { answerId: string | null; milliseconds: number | null };

export const LONGEST_ANSWER_MS = 30 * 60 * 1000;
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function checkedRecord(sent: unknown): AnswerRecord & { answerId: string } {
  const { answerId, milliseconds } = (sent ?? {}) as Partial<Record<keyof AnswerRecord, unknown>>;
  const isTime = typeof milliseconds === "number" && Number.isFinite(milliseconds) && milliseconds >= 0;
  return {
    answerId: typeof answerId === "string" && UUID.test(answerId) ? answerId : crypto.randomUUID(),
    milliseconds: isTime ? Math.min(Math.round(milliseconds), LONGEST_ANSWER_MS) : null,
  };
}
