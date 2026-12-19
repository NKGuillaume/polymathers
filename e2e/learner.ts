import { localDb } from "../tests/integration/db";

let db: ReturnType<typeof localDb> | undefined;
export const learn = () => (db ??= localDb()).schema("learn"); // one client: localDb() asks the CLI for keys each time

export const userId = async (username: string) =>
  (await learn().from("profiles").select("user_id").eq("username", username).single().throwOnError()).data!.user_id as string;

/** Deletes a learner's rows on fixture lessons: left behind, they would block publishing content/ again (orphan check). */
export async function cleanupLearner(uid: string) {
  for (const t of ["attempts", "concept_state", "tutor_threads", "lesson_progress", "enrollments"])
    await learn().from(t).delete().eq("user_id", uid).throwOnError();
}
