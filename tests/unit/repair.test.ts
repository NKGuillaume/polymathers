import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { bank } from "@/lib/repair/bank";
import { evaluateRepair, present, type Kind } from "@/lib/repair/grade";

function attempt(kind: Kind, index: number, line: number | null, answer: string) {
  return evaluateRepair({ kind, index, stage: "repair", line, answer });
}

for (const kind of ["expression", "algorithm"] as const) {
  describe(kind, () => {
    bank[kind].forEach((item, index) => {
      it("separates location and repair and asks for evidence on case " + index, () => {
        expect(Object.keys(present(kind, index)).sort()).toEqual(["choices", "evidence", "lines", "prompt", "spoken"]);
        expect(item.choices).not.toContain(item.lines[item.at]);
        expect(new Set(item.choices).size).toBe(item.choices.length);
        item.lines.forEach((_, line) => item.choices.forEach((answer, choice) => {
          const result = attempt(kind, index, line, answer);
          expect(result.complete).toBeUndefined();
          if (line === item.at && choice === item.key) {
            expect(result.stage).toBe("verify");
            expect(result.corrected).toBe(answer);
          } else {
            expect(result.miss).toBe(line === item.at ? "replacement" : choice === item.key ? "location" : "both");
            const evidence = line === item.at ? item.errors[choice] : item.location[line];
            expect(evidence).toBeTruthy();
            expect(result.message).toContain(evidence);
            expect(result.probe).toBeDefined();
          }
        }));
        for (const stage of ["contrast", "diagnostic", "verify", "boundary"] as const) {
          const probe = item[stage];
          if (!probe) continue;
          expect(probe[1][probe[2]]).toBeTruthy();
          probe[1].forEach((answer, i) => {
            expect(evaluateRepair({ kind, index, stage, line: null, answer }).complete).toBeUndefined();
            const result = evaluateRepair({ kind, index, stage, line: item.at, repair: item.choices[item.key], verified: item.verify[1][item.verify[2]], answer });
            const final = stage === "boundary" || (stage === "verify" && !item.boundary);
            expect(!!result.complete).toBe(final && i === probe[2]);
          });
        }
      });
    });
  });
}

it("accepts only bounded equivalent terms and preserves the domain at zero", () => {
  for (const value of ["+5", "5.0", "05.000"]) expect(attempt("expression", 0, 0, value).stage).toBe("verify");
  for (const value of ["12*x^2", "12.0 x²", "12 × x^2"]) expect(attempt("expression", 1, 0, value).stage).toBe("verify");
  for (const value of ["", " ", "x/x", "5 + 0", "5e0", "5t", "5**x", "5x^0", "5()", "alert(5)", "1 2x²", "NaN", "*x"]) {
    expect(attempt("expression", 0, 0, value).invalid).toBe(true);
  }
  expect(attempt("expression", 0, null, "5").invalid).toBe(true);
  expect(attempt("algorithm", 0, 5, "return 1").invalid).toBe(true);
  expect(() => attempt("expression", 0, 0, "5".repeat(1000))).toThrow();
  expect(() => attempt("algorithm", 5, 0, "")).toThrow();
});

it("checks every offered signed term against independent polynomial derivatives", () => {
  const originals = [[0, 5, 9], [0, -2, 0, 4], [7, 3, 2]];
  bank.expression.forEach((item, index) => {
    const derivative = originals[index].slice(1).map((c, power) => c * (power + 1));
    item.lines.forEach((_, line) => item.choices.forEach((answer, choice) => {
      const coefficients = [0, 0, 0, 0];
      item.lines.with(line, answer).forEach(term => {
        const degree = term.endsWith("³") ? 3 : term.endsWith("²") ? 2 : /[xt]$/.test(term) ? 1 : 0;
        coefficients[degree] += Number(term.replace("−", "-").replace(/[xt].*/, ""));
      });
      expect(coefficients.every((c, i) => c === (derivative[i] ?? 0))).toBe(line === item.at && choice === item.key);
    }));
  });
});

it("checks all authored line edits against a bounded independent search oracle", () => {
  const proof = spawnSync("python3", ["-I", "-c", `
import itertools, json, sys
cases = [list(a) for n in range(7) for a in itertools.combinations(range(-3, 4), n)]
cases += [[2,6], [9], [3,7,9], [11,19,31,42]]
def valid(lines):
    try:
        env = {}
        program = "\\n".join(lines).replace("  while ", "  budget = len(a) + 1\\n  while ")
        program = program.replace("    m =", "    budget -= 1\\n    if budget < 0: raise ValueError()\\n    m =")
        exec(program, env)
        for a in cases:
            for t in [*range(-5, 11), *a]:
                if env["find"](a, t) != (a.index(t) if t in a else -1):
                    return False
        return True
    except (SyntaxError, NameError, IndexError, ValueError, KeyError):
        return False
for task in json.load(sys.stdin):
    assert not valid(task["lines"])
    for i in range(len(task["lines"])):
        for j, choice in enumerate(task["choices"]):
            lines = task["lines"].copy()
            lines[i] = choice
            assert valid(lines) == (i == task["at"] and j == task["key"]), (i,j,lines)
`], { input: JSON.stringify(bank.algorithm), timeout: 5000, encoding: "utf8" });
  expect(proof.status, proof.stderr || proof.error?.message).toBe(0);
});
