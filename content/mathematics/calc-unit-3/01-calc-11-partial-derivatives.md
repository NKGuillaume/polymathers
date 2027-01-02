---
slug: calc-11-partial-derivatives
title: Partial derivatives
objectives:
- How does a function change when only one input moves?
- Which input is held fixed?
concepts:
- partial-derivatives
exercises:
- key: trace
  concept: partial-derivatives
  kind: check
  dimension: application
  format: order
  prompt: Build the partial derivative steps in order.
  items:
  - Hold every other variable fixed
  - Differentiate with respect to the chosen variable
  - Evaluate at the point
  reference_answer: Hold every other variable fixed → Differentiate with respect to the chosen variable → Evaluate at the point
  difficulty: 2
- key: measure
  concept: partial-derivatives
  kind: check
  dimension: application
  format: numeric
  prompt: f(x,y) = x^2 y. Partial with respect to x at (2,3)?
  answer: 12
  tolerance: 0
  reference_answer: 2x y at (2,3) is 12.
  difficulty: 2
- key: repair
  concept: partial-derivatives
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: A partial holds the other variables fixed.
  difficulty: 2
  format: fix
  lines:
  - Partial treats other variables as constants
  - Partial differentiates every variable at once
  - Only the chosen variable moves
  wrong: 1
  fix: Partial treats other variables as constants
  decoys:
  - Differentiate all at once
  replies:
  - piece: Differentiate all at once
    note: Only one variable moves.
- key: decision
  concept: partial-derivatives
  kind: check
  dimension: application
  prompt: Which partial shows how f changes when only y moves?
  reference_answer: The partial with respect to y.
  difficulty: 2
  format: blanks
  text: The {{partial with respect to y}}.
  decoys:
  - ordinary derivative in x
  replies:
  - piece: ordinary derivative in x
    note: That holds y fixed, not the reverse.
- key: new-case
  concept: partial-derivatives
  kind: check
  dimension: application
  prompt: f(x,y) = x y^2. Partial with respect to y at (1,2)?
  reference_answer: 2 x y at (1,2) is 4.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: partial-derivatives
  kind: check
  dimension: application
  prompt: How does a function change when only one input moves?
  reference_answer: Take the partial with respect to that input.
  difficulty: 2
  format: choice
  options:
  - text: Take the partial with respect to that input
    correct: true
  - text: Differentiate every variable
    note: Only one variable moves.
  case_of: trace
- key: another-measure
  concept: partial-derivatives
  kind: check
  dimension: application
  format: numeric
  prompt: f(x,y) = 3x + 4y. Partial with respect to x at any point?
  answer: 3
  tolerance: 0
  reference_answer: Constant 3.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: partial-derivatives
  kind: check
  dimension: application
  prompt: Which partial shows how f changes when only y moves?
  reference_answer: The partial with respect to y.
  difficulty: 2
  format: choice
  options:
  - text: The partial with respect to y
    correct: true
  - text: The ordinary derivative in x
    note: That holds y fixed, not the reverse.
  case_of: repair
- key: another-decision
  concept: partial-derivatives
  kind: check
  dimension: application
  format: numeric
  prompt: f(x,y) = x^2 y. Partial with respect to x at (2,3)?
  answer: 12
  tolerance: 0
  reference_answer: 2x y at (2,3) is 12.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: partial-derivatives
  kind: check
  dimension: application
  prompt: f(x,y) = e^(x y). Partial with respect to x at (0,1)?
  reference_answer: y e^(x y) at (0,1) is 1.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: new-case
- key: count
  concept: partial-derivatives
  kind: end_check
  stage: recall
  dimension: recall
  prompt: f(x,y) = x^2 y. Partial with respect to x at (2,3)?
  reference_answer: 2x y at (2,3) is 12.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{12}}
- key: reason
  concept: partial-derivatives
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which partial shows how f changes when only y moves?
  reference_answer: The partial with respect to y.
  difficulty: 3
  format: choice
  options:
  - text: The partial with respect to y
    correct: true
  - text: The ordinary derivative in x
    note: That holds y fixed, not the reverse.
- key: elsewhere
  concept: partial-derivatives
  kind: end_check
  stage: transfer
  dimension: application
  prompt: f(x,y) = e^(x y). Partial with respect to x at (0,1)?
  reference_answer: y e^(x y) at (0,1) is 1.
  difficulty: 3
  format: numeric
  answer: 1
  tolerance: 0
- key: first
  concept: partial-derivatives
  kind: end_check
  stage: apply
  dimension: application
  prompt: How does a function change when only one input moves?
  reference_answer: Take the partial with respect to that input.
  difficulty: 2
  format: choice
  options:
  - text: Take the partial with respect to that input
    correct: true
  - text: Differentiate every variable
    note: Only one variable moves.
- key: sequence
  concept: partial-derivatives
  kind: end_check
  dimension: application
  format: order
  prompt: Put the partial derivative steps in order.
  items:
  - Hold every other variable fixed
  - Differentiate with respect to the chosen variable
  - Evaluate at the point
  reference_answer: Hold every other variable fixed → Differentiate with respect to the chosen variable → Evaluate at the point
  difficulty: 2
  stage: apply
---

## Partial derivatives {#prediction}
<!-- locator: Partial derivatives -->
<!-- concept: partial-derivatives -->
<!-- short -->

An AI differentiates every variable when asked for a partial. What did it fail to hold still?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: partial-derivatives -->
<!-- short -->

A partial derivative holds every other variable fixed and differentiates with respect to one chosen variable.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: partial-derivatives -->
<!-- short -->

**An AI says the partial with respect to x differentiates every variable. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A partial treats other variables as constants. Only one variable moves.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Hold the other inputs fixed when you take a partial.

**Check your result.** f(x,y) = e^(x y). Partial with respect to x at (0,1)? 1. y e^(x y) at (0,1) is 1.

## Partial derivatives {#read}
<!-- locator: Full text -->

**How does a function change when only one input moves?** Take the partial with respect to that input.

A partial derivative holds every other variable fixed and differentiates with respect to one chosen variable.

1. Hold every other variable fixed
2. Differentiate with respect to the chosen variable
3. Evaluate at the point

**f(x,y) = x^2 y. Partial with respect to x at (2,3)?** 2x y at (2,3) is 12.

A partial treats other variables as constants. Only one variable moves.

**Which partial shows how f changes when only y moves?** The partial with respect to y.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
