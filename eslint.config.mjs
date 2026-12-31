import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**", "lib/**", "components/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            'CallExpression[callee.property.name="eq"][arguments.0.value="slug"]:has(CallExpression[callee.property.name="from"][arguments.0.value="lessons"]):not(:has(Literal[value=/pathways!inner/]))',
          message: "Looking a lesson up by its address must join pathways!inner, or it can show another learner's private lesson.",
        },
        {
          selector: "CallExpression[callee.property.name='rpc'][arguments.0.value=/^save_(attempt|practice_answer)$/]:not(:has(Property[key.name='p_answer_id']))",
          message: "Send p_answer_id from checkedRecord(). Without it a resent answer is saved twice and its round is counted wrong.",
        },
      ],
    },
  },
  {
    files: ["components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-properties": ["error", { object: "crypto", property: "randomUUID", message: "Browsers only have it on https and since 2021. Use newAnswerId() from lib/assess/answer-record.ts." }],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
]);
