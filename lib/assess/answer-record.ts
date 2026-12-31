export type AnswerRecord = { answerId: string; milliseconds: number | null };

export const LONGEST_ANSWER_MS = 30 * 60 * 1000;
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const UUID_BYTES = 16;

export function newAnswerId(): string {
  const digits = Array.from(crypto.getRandomValues(new Uint8Array(UUID_BYTES)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  return digits.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}

export function checkedRecord(sent: unknown): AnswerRecord {
  const { answerId, milliseconds } = (sent ?? {}) as Partial<Record<keyof AnswerRecord, unknown>>;
  const isTime = typeof milliseconds === "number" && Number.isFinite(milliseconds) && milliseconds >= 0;
  return {
    answerId: typeof answerId === "string" && UUID.test(answerId) ? answerId : newAnswerId(),
    milliseconds: isTime ? Math.min(Math.round(milliseconds), LONGEST_ANSWER_MS) : null,
  };
}
