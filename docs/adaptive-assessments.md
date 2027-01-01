# Adaptive assessments (math and computer science)

Some checks are adaptive: the learner sees a finished but wrong artifact and must find the exact mistake, then fix it. The same idea works for algebra and for code.

This note is also in the full lesson plan.

## Math: expression-fix

The learner is shown a wrong derivative or simplification. Each number or term separated by an operator is an index. They click the wrong term and type the correction.

Example: someone differentiated \(5x + 9x^2\) and wrote \(5x + 18x\). The first term should be \(5\), not \(5x\).

Spec: `docs/exercise-formats/expression-fix.md`. Two examples live in the Power and Sum Rules lesson on `curriculum/calculus-full-plan`.

## Computer science: algorithm-fix

The learner is given a short buggy algorithm (or function), a starting input, and the expected output. They must locate the bug and correct it. The same index idea can mark lines or expressions inside the code.

Example: a sort that fails on an empty list, or a binary-search midpoint that overflows. The learner sees the input, the wrong output, and the code, then patches the line that breaks.

Both formats stay hands-on: no free-form essay, only “which piece is wrong and what should it be.”
