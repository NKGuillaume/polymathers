import { execFileSync } from "node:child_process";

const base = process.argv[2] ?? "origin/main";
const git = (...args) => execFileSync("git", args, { encoding: "utf8", cwd: `${import.meta.dirname}/..` });
const lines = (text) => text.split("\n").filter(Boolean);

const removed = lines(git("diff", "--no-renames", "--diff-filter=D", "--name-only", `${base}...HEAD`, "--", "public"));
const usedBy = (picture) => {
  try {
    return lines(git("grep", "-lF", picture.replace("public", ""), base, "--", "content"));
  } catch (error) {
    if (error.status === 1) return [];
    throw error;
  }
};
const missing = removed.filter((picture) => usedBy(picture).length);
if (missing.length) {
  console.error(`Lessons on ${base} still show these pictures, so the live site needs them until the next publish:\n${missing.join("\n")}\nKeep them now, and remove them in a pull request after the publish.`);
  process.exit(1);
}
console.log(`${removed.length} removed pictures, none still shown by a lesson`);
