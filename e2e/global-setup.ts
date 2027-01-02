import { execSync } from "node:child_process";
import { localDb } from "../tests/integration/db";
import { cleanupLearner, userId } from "./learner";

const USERS = ["ada", "bea", "cyd", "dee", "eve", "fay", "gus", "hal", "ivy", "jon", "kay", "lia", "ned", "oli", "pam", "quy", "rae", "sam", "tia", "uma", "vic", "wes", "xia", "yul"];

export default async function globalSetup() {
  execSync("npm run publish:content -- --target local --content tests/fixtures/content --allow-draft", { stdio: "inherit" });

  const password = process.env.E2E_PASSWORD;
  if (!password) throw new Error("E2E_PASSWORD is not set");
  const db = localDb();
  const learn = db.schema("learn");
  const today = new Date().toISOString().slice(0, 10);
  const { data: list, error: lerr } = await db.auth.admin.listUsers({ perPage: 1000 });
  if (lerr) throw lerr;

  for (const username of USERS) {
    const email = `${username}@example.test`;
    const old = list.users.find((u) => u.email === email);
    if (old) {
      const { error } = await db.auth.admin.deleteUser(old.id);
      if (error) throw error;
    }
    const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (error) throw error;
    const { error: perr } = await learn.from("profiles").insert({ user_id: data.user.id, username, timezone: "UTC", verified_human: true });
    if (perr) throw perr;
    if (username === "bea" || username === "dee") {
      const { error: uerr } = await learn.from("ai_usage").insert({ user_id: data.user.id, day: today, grade_calls: 60 });
      if (uerr) throw uerr;
    }
  }

  return async () => {
    for (const username of USERS) await cleanupLearner(await userId(username));
  };
}
