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
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
]);
