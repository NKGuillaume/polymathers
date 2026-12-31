import { randomUUID } from "node:crypto";
import path from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { loadContent } from "@/lib/content/load";
import { publish } from "@/lib/content/publish";

export async function enrolledLearner(db: SupabaseClient, lessonSlug: string): Promise<{ id: string; client: SupabaseClient }> {
  const learn = db.schema("learn");
  await publish(loadContent(path.resolve(__dirname, "../fixtures/content")), db);
  const name = `t${randomUUID().slice(0, 8)}`;
  const account = { email: `${name}@example.test`, password: randomUUID() };
  const made = await db.auth.admin.createUser({ ...account, email_confirm: true });
  if (made.error) throw made.error;
  const { id } = made.data.user;
  const client = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await client.auth.signInWithPassword(account);
  if (error) throw error;
  await learn.from("profiles").upsert({ user_id: id, username: name, verified_human: true }).throwOnError();
  const lesson = (await learn.from("lessons").select("pathway_id").eq("slug", lessonSlug).single().throwOnError()).data!;
  await learn.from("enrollments").insert({ user_id: id, pathway_id: lesson.pathway_id }).throwOnError();
  return { id, client };
}
