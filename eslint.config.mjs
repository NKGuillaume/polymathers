import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const deletesRows = 'CallExpression[callee.property.name="delete"]:matches([arguments.length=0], [arguments.0.type="ObjectExpression"])';
const noRowDelete = {
  create: (context) => ({
    [`${deletesRows}:not(VariableDeclarator[id.name="saveLinks"] *)`]: (node) =>
      context.report({
        node,
        message: "Deleting rows can take learners' answers with them, or leave a lesson empty if the run stops halfway. Use saveLinks for links, retire a question or hide a lesson.",
      }),
  }),
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**", "lib/**", "scripts/**"],
    plugins: { polymathers: { rules: { "no-row-delete": noRowDelete } } },
    rules: { "polymathers/no-row-delete": "error" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
]);
