---
slug: calc-05-power-and-sum-rules
title: Power and sum rules
objectives:
- What is the derivative of a power and of a sum?
- Which rule applies first?
concepts:
- power-rule
- sum-rule
exercises:
- key: trace
  concept: power-rule
  kind: check
  dimension: application
  format: order
  prompt: Build the power rule steps in order.
  items:
  - Bring the power down
  - Subtract one from the power
  - Multiply the coefficient
  reference_answer: Bring the power down → Subtract one from the power → Multiply the coefficient
  difficulty: 2
- key: measure
  concept: power-rule
  kind: check
  dimension: application
  format: numeric
  prompt: What is the derivative of 3x^4 at x=1?
  answer: 12
  tolerance: 0
  reference_answer: 3 * 4 * x^3 at 1 is 12.
  difficulty: 2
- key: repair
  concept: sum-rule
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: The derivative of a sum is the sum of the derivatives.
  difficulty: 2
  format: fix
  lines:
  - "Power rule: bring power down and reduce by one"
  - Derivative of a sum is the product of the derivatives
  - Apply power rule to each term separately
  wrong: 1
  fix: Derivative of a sum is the sum of the derivatives
  decoys:
  - Add the powers first
  replies:
  - piece: Add the powers first
    note: Each term keeps its own power.
- key: expression-repair
  concept: power-rule
  kind: check
  dimension: application
  format: fix
  prompt: "Someone differentiated 5x + 9x² and wrote 5x + 18x. Find the mistake and fix it."
  reference_answer: "The derivative of 5x is 5, not 5x. Correct result: 5 + 18x."
  difficulty: 2
  lines:
  - "5x"
  - "+"
  - "18x"
  wrong: 0
  fix: "5"
  decoys:
  - "5x"
  replies:
  - piece: "5x"
    note: "Derivative of 5x is the constant 5."
- key: expression-repair-2
  concept: power-rule
  kind: check
  dimension: application
  format: fix
  prompt: "Someone differentiated 4x³ - 2x and wrote 12x³ - 2. Find the mistake and fix it."
  reference_answer: "Power rule on 4x³ gives 12x², not 12x³. Correct result: 12x² - 2."
  difficulty: 2
  lines:
  - "12x³"
  - "-"
  - "2"
  wrong: 0
  fix: "12x²"
  decoys:
  - "12x³"
  replies:
  - piece: "12x³"
    note: "Bring the power down and reduce it by one: 3 * 4x² = 12x²."
- key: decision
  concept: power-rule
  kind: check
  dimension: application
  prompt: Which rule gives the derivative of x^2 + 5x?
  reference_answer: Power rule on each term, then sum rule.
  difficulty: 2
  format: blanks
  text: Apply the {{power rule}} then the {{sum rule}}.
  decoys:
  - product rule only
  replies:
  - piece: product rule only
    note: There is no product of functions here.
- key: new-case
  concept: power-rule
  kind: check
  dimension: application
  prompt: Derivative of 2x^3 - 4x at x=2?
  reference_answer: 6x^2 - 4 at 2 is 24 - 4 = 20.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
- key: another-trace
  concept: power-rule
  kind: check
  dimension: application
  prompt: What is the derivative of a power and of a sum?
  reference_answer: Power rule then sum of derivatives.
  difficulty: 2
  format: choice
  options:
  - text: Bring power down, reduce by one; sum the results
    correct: true
  - text: Multiply the powers
    note: Powers are not multiplied.
  case_of: trace
- key: another-measure
  concept: power-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of x^5 at x=1?
  answer: 5
  tolerance: 0
  reference_answer: 5x^4 at 1 is 5.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: sum-rule
  kind: check
  dimension: application
  prompt: Which rule gives the derivative of x^2 + 5x?
  reference_answer: Power rule on each term, then sum rule.
  difficulty: 2
  format: choice
  options:
  - text: Power rule then sum rule
    correct: true
  - text: Product rule only
    note: There is no product of functions here.
  case_of: repair
- key: another-decision
  concept: power-rule
  kind: check
  dimension: application
  format: numeric
  prompt: What is the derivative of 3x^4 at x=1?
  answer: 12
  tolerance: 0
  reference_answer: 3 * 4 * x^3 at 1 is 12.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: power-rule
  kind: check
  dimension: application
  prompt: Derivative of 4x^2 + 7 at x=3?
  reference_answer: 8x at 3 is 24.
  difficulty: 2
  format: numeric
  answer: 24
  tolerance: 0
  case_of: new-case
- key: count
  concept: power-rule
  kind: end_check
  stage: recall
  dimension: recall
  prompt: What is the derivative of 3x^4 at x=1?
  reference_answer: 3 * 4 * x^3 at 1 is 12.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{12}}
- key: reason
  concept: sum-rule
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which rule gives the derivative of x^2 + 5x?
  reference_answer: Power rule on each term, then sum rule.
  difficulty: 3
  format: choice
  options:
  - text: Power rule then sum rule
    correct: true
  - text: Product rule only
    note: There is no product of functions here.
- key: elsewhere
  concept: power-rule
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Derivative of 4x^2 + 7 at x=3?
  reference_answer: 8x at 3 is 24.
  difficulty: 3
  format: numeric
  answer: 24
  tolerance: 0
- key: first
  concept: power-rule
  kind: end_check
  stage: apply
  dimension: application
  prompt: What is the derivative of a power and of a sum?
  reference_answer: Power rule then sum of derivatives.
  difficulty: 2
  format: choice
  options:
  - text: Bring power down, reduce by one; sum the results
    correct: true
  - text: Multiply the powers
    note: Powers are not multiplied.
- key: sequence
  concept: power-rule
  kind: end_check
  dimension: application
  format: order
  prompt: Put the power rule steps in order.
  items:
  - Bring the power down
  - Subtract one from the power
  - Multiply the coefficient
  reference_answer: Bring the power down → Subtract one from the power → Multiply the coefficient
  difficulty: 2
  stage: apply
- key: power-rule-contrast
  concept: power-rule
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: Which derivative rule applies directly to x cubed plus x squared?
  reference_answer: A sum gives 3x² + 2x. Multiplying the derivatives would give 6x³.
  format: choice
  options:
  - text: Multiply the two derivatives
    note: A sum gives 3x² + 2x. Multiplying the derivatives would give 6x³.
  - text: Differentiate each term and add
    correct: true
- key: sum-order
  concept: sum-rule
  kind: check
  dimension: application
  format: order
  prompt: Put the sum-rule steps in order.
  items:
  - Split the sum
  - Differentiate each term
  - Add the results
  reference_answer: Split the sum then differentiate each term then add the results
  difficulty: 2
- key: another-sum-order
  concept: sum-rule
  kind: check
  dimension: application
  format: order
  case_of: sum-order
  prompt: Put the same sum-rule steps in order on a smaller sum.
  items:
  - Split the sum
  - Differentiate each term
  - Add the results
  reference_answer: Split the sum then differentiate each term then add the results
  difficulty: 2
- key: sum-transfer
  concept: sum-rule
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. The derivative of 4x plus 7x. What is the coefficient of x?"
  answer: 11
  tolerance: 0
  reference_answer: "4 plus 7 is 11."
  difficulty: 2
---

## Power and sum rules {#prediction}
<!-- locator: Power and sum rules -->
<!-- concept: power-rule -->
<!-- short -->

An AI says the derivative of x^2 + x is 2x times 1. Which rule did it mix up?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: power-rule -->
<!-- short -->

Power rule: bring the power down and reduce it by one. Sum rule: the derivative of a sum is the sum of the derivatives.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: power-rule -->
<!-- short -->

**An AI says the derivative of x^2 + x is 2x * 1. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Derivative of a sum is the sum of the derivatives. Each term keeps its own power.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Apply the power rule to each term, then add the results.

**Check your result.** Derivative of 4x^2 + 7 at x=3? 24. 8x at 3 is 24.

## Power and sum rules {#read}
<!-- locator: Full text -->

**What is the derivative of a power and of a sum?** Power rule then sum of derivatives.

Power rule: bring the power down and reduce it by one. Sum rule: the derivative of a sum is the sum of the derivatives.

1. Bring the power down
2. Subtract one from the power
3. Multiply the coefficient

**What is the derivative of 3x^4 at x=1?** 3 * 4 * x^3 at 1 is 12.

Derivative of a sum is the sum of the derivatives. Each term keeps its own power.

**Which rule gives the derivative of x^2 + 5x?** Power rule on each term, then sum rule.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
