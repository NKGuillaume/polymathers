import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const OUR_CODE = ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}", "proxy.ts"];

const IGNORED_ERROR = "Take `error` too and handle it. When the database can't be reached, `data` is empty, and the outage would look like a real answer.";
const nameOf = (property) => (property.type === "Property" && !property.computed ? property.key.name : undefined);
const readsOf = (variable) => variable.references.filter((reference) => !reference.init).map(({ identifier: { parent }, identifier }) =>
  parent.type === "MemberExpression" && parent.object === identifier && !parent.computed ? parent.property.name : "whole result");
const SPEAKS_FOR_ITSELF = /\.(json|throwOnError|safeParseAsync)\(|^await import\(/;
const isPlainRead = (context, declaration) => declaration?.init?.type === "AwaitExpression" && !SPEAKS_FOR_ITSELF.test(context.sourceCode.getText(declaration.init));
const checkReadError = {
  create: (context) => ({
    ObjectPattern: (node) => {
      if (node.parent.type === "Property" || node.properties.some((property) => property.type === "RestElement")) return;
      const names = node.properties.map(nameOf);
      const declaration = context.sourceCode.getAncestors(node).findLast((parent) => parent.type === "VariableDeclarator");
      if (isPlainRead(context, declaration) && names.includes("data") && !names.includes("error")) context.report({ node, message: IGNORED_ERROR });
    },
    VariableDeclarator: (node) => {
      if (!isPlainRead(context, node)) return;
      for (const variable of context.sourceCode.getDeclaredVariables(node)) {
        const reads = readsOf(variable);
        if (reads.includes("data") && !reads.includes("error") && !reads.includes("whole result")) context.report({ node: variable.identifiers[0], message: IGNORED_ERROR });
      }
    },
  }),
};
const forbid = (selector, message) => ({ create: (context) => ({ [selector]: (node) => context.report({ node, message }) }) });
const outages = {
  rules: {
    "check-read-error": checkReadError,
    "use-current-user": forbid(
      "CallExpression[callee.property.name='getUser']",
      "Use currentUser() from lib/auth/current-user.ts. It can tell a signed-out learner from a sign-in service that can't be reached.",
    ),
  },
};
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
  { files: OUR_CODE, plugins: { outages }, rules: { "outages/check-read-error": "error", "outages/use-current-user": "error" } },
  { files: ["lib/auth/current-user.ts"], rules: { "outages/use-current-user": "off" } },
  {
    files: ["app/**", "lib/**", "scripts/**"],
    plugins: { polymathers: { rules: { "no-row-delete": noRowDelete } } },
    rules: { "polymathers/no-row-delete": "error" },
  },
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
        {
          selector: "CallExpression[callee.name=/^use(Layout)?Effect$/] > ArrowFunctionExpression.arguments:first-child:matches([body.type='CallExpression'], [body.type='ChainExpression'])",
          message: "Put the body in braces. React calls whatever an effect returns as its clean-up, and newer browsers return a promise from scrollIntoView, which crashes the page.",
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
