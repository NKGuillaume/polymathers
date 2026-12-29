import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const OUR_CODE = ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}", "proxy.ts"];

const ANSWER_WITHOUT_ID = {
  selector: "CallExpression[callee.property.name='rpc'][arguments.0.value=/^save_(attempt|practice_answer)$/]:not(:has(Property[key.name='p_answer_id']))",
  message: "Send p_answer_id from checkedRecord(). Without it a resent answer is saved twice and its round is counted wrong.",
};
const READ_WITHOUT_ERROR = {
  selector: "VariableDeclarator:has(> AwaitExpression) ObjectPattern:has(> Property[key.name='data']):not(:has(> Property[key.name='error']))",
  message: "Take `error` too and handle it. When the database can't be reached, `data` is empty, and the outage would look like a real answer.",
};
const DIRECT_SIGN_IN_CHECK = {
  selector: "CallExpression[callee.property.name='getUser']",
  message: "Use currentUser() from lib/auth/current-user.ts. It can tell a signed-out learner from a sign-in service that can't be reached.",
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { files: OUR_CODE, rules: { "no-restricted-syntax": ["error", ANSWER_WITHOUT_ID, READ_WITHOUT_ERROR, DIRECT_SIGN_IN_CHECK] } },
  { files: ["lib/auth/current-user.ts"], rules: { "no-restricted-syntax": ["error", READ_WITHOUT_ERROR] } },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
]);
