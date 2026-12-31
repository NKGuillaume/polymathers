import { execSync } from "node:child_process";

export default function setup() {
  execSync("npm run publish:content -- --target local --allow-draft", { stdio: "inherit" });
}
