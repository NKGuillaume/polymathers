type Session = { lesson_id: string | null; lesson: unknown; finished_at: string | null };

export function unfinished<T extends Session>(sessions: T[]): T | undefined {
  return sessions.find((session) => !session.finished_at && (!session.lesson_id || session.lesson));
}
