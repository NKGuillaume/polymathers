import { execSync } from "node:child_process";
import { localDb } from "../tests/integration/db";
import { cleanupLearner, userId } from "./learner";

const USERS = ["ada", "bea", "cyd", "dee", "eve", "fay", "gus", "hal"];

// Publishes the fixture content to the LOCAL stack and recreates the e2e users from scratch (no enrolments, no progress).
export default async function globalSetup() {
  // --allow-draft: lessons published locally from content/ go to draft, so the fixture catalog is all e2e sees
  // (reversible: publishing content/ again restores them)
  execSync("npm run publish:content -- --target local --content tests/fixtures/content --allow-draft", { stdio: "inherit" });

  const password = process.env.E2E_PASSWORD;
  if (!password) throw new Error("E2E_PASSWORD is not set");
  const db = localDb(); // refuses a non-local URL
  const learn = db.schema("learn");
  const today = new Date().toISOString().slice(0, 10); // the UTC day, matching timezone UTC
  const { data: list, error: lerr } = await db.auth.admin.listUsers({ perPage: 1000 });
  if (lerr) throw lerr;

  for (const username of USERS) {
    const email = `${username}@example.test`;
    const old = list.users.find((u) => u.email === email);
    if (old) {
      const { error } = await db.auth.admin.deleteUser(old.id); // cascades profiles, enrolments, progress, ai_usage
      if (error) throw error;
    }
    const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (error) throw error;
    const { error: perr } = await learn.from("profiles").insert({ user_id: data.user.id, username, timezone: "UTC", verified_human: true });
    if (perr) throw perr;
    if (username === "bea" || username === "dee") {
      const { error: uerr } = await learn.from("ai_usage").insert({ user_id: data.user.id, day: today, tutor_calls: 30, grade_calls: 60 });
      if (uerr) throw uerr;
    }
  }

  // teardown: a page still open can save its reading position after its spec's own cleanup, which would block publishing content/
  return async () => {
    for (const username of USERS) await cleanupLearner(await userId(username));
  };
}
