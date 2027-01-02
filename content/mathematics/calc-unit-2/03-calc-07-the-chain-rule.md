---
slug: calc-07-the-chain-rule
title: The chain rule
objectives:
- How do you differentiate a composition of functions?
- What is the outer derivative times the inner derivative?
concepts:
- chain-rule
exercises:
- key: trace
  concept: chain-rule
  kind: check
  dimension: application
  format: order
  prompt: Build the chain rule steps in order.
  items:
  - Identify the outer and inner functions
  - Differentiate the outer and keep the inner
  - Multiply by the derivative of the inner
  reference_answer: Identify the outer and inner functions → Differentiate the outer and keep the inner → Multiply by the derivative of the inner
  difficulty: 2
- key: measure
  concept: chain-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of (2x + 1)^3 at x=1?
  answer: 54
  tolerance: 0
  reference_answer: 3(2x+1)^2 * 2 at 1 is 3*9*2 = 54.
  difficulty: 2
- key: repair
  concept: chain-rule
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: The chain rule multiplies by the inner derivative.
  difficulty: 2
  format: fix
  lines:
  - Outer derivative times inner derivative
  - Derivative of a composition is just the outer derivative
  - Both parts are required
  wrong: 1
  fix: Multiply by the derivative of the inner
  decoys:
  - Ignore the inner function
  replies:
  - piece: Ignore the inner function
    note: The inner derivative is required.
- key: decision
  concept: chain-rule
  kind: check
  dimension: application
  prompt: Derivative of sin(3x)?
  reference_answer: 3 cos(3x).
  difficulty: 2
  format: blanks
  text: The derivative is {{3 cos(3x)}}.
  decoys:
  - cos(3x) only
  replies:
  - piece: cos(3x) only
    note: Missing the chain rule factor of 3.
- key: new-case
  concept: chain-rule
  kind: check
  dimension: application
  prompt: Derivative of e^(2x) at x=0?
  reference_answer: 2 e^(2x) at 0 is 2.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: chain-rule
  kind: check
  dimension: application
  prompt: How do you differentiate a composition of functions?
  reference_answer: Outer derivative times inner derivative.
  difficulty: 2
  format: choice
  options:
  - text: Outer' (inner) * inner'
    correct: true
  - text: Outer' only
    note: Missing the inner derivative.
  case_of: trace
- key: another-measure
  concept: chain-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of (x^2 + 1)^2 at x=1?
  answer: 8
  tolerance: 0
  reference_answer: 2(x^2+1)*2x at 1 is 2*2*2 = 8.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: chain-rule
  kind: check
  dimension: application
  prompt: Derivative of sin(3x)?
  reference_answer: 3 cos(3x).
  difficulty: 2
  format: choice
  options:
  - text: 3 cos(3x)
    correct: true
  - text: cos(3x) only
    note: Missing the chain rule factor of 3.
  case_of: repair
- key: another-decision
  concept: chain-rule
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of (2x + 1)^3 at x=1?
  answer: 54
  tolerance: 0
  reference_answer: 3(2x+1)^2 * 2 at 1 is 3*9*2 = 54.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: chain-rule
  kind: check
  dimension: application
  prompt: Derivative of sqrt(x^2 + 1) at x=0?
  reference_answer: (1/2)(x^2+1)^(-1/2)*2x at 0 is 0.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
  case_of: new-case
- key: count
  concept: chain-rule
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Derivative of (2x + 1)^3 at x=1?
  reference_answer: 3(2x+1)^2 * 2 at 1 is 3*9*2 = 54.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{54}}
- key: reason
  concept: chain-rule
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Derivative of sin(3x)?
  reference_answer: 3 cos(3x).
  difficulty: 3
  format: choice
  options:
  - text: 3 cos(3x)
    correct: true
  - text: cos(3x) only
    note: Missing the chain rule factor of 3.
- key: elsewhere
  concept: chain-rule
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Derivative of sqrt(x^2 + 1) at x=0?
  reference_answer: (1/2)(x^2+1)^(-1/2)*2x at 0 is 0.
  difficulty: 3
  format: numeric
  answer: 0
  tolerance: 0
- key: first
  concept: chain-rule
  kind: end_check
  stage: apply
  dimension: application
  prompt: How do you differentiate a composition of functions?
  reference_answer: Outer derivative times inner derivative.
  difficulty: 2
  format: choice
  options:
  - text: Outer' (inner) * inner'
    correct: true
  - text: Outer' only
    note: Missing the inner derivative.
- key: sequence
  concept: chain-rule
  kind: end_check
  dimension: application
  format: order
  prompt: Put the chain rule steps in order.
  items:
  - Identify the outer and inner functions
  - Differentiate the outer and keep the inner
  - Multiply by the derivative of the inner
  reference_answer: Identify the outer and inner functions → Differentiate the outer and keep the inner → Multiply by the derivative of the inner
  difficulty: 2
  stage: apply
---

## The chain rule {#prediction}
<!-- locator: The chain rule -->
<!-- concept: chain-rule -->
<!-- short -->

An AI says the derivative of sin(x^2) is cos(x^2). What factor is missing?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: chain-rule -->
<!-- short -->

The chain rule is the outer derivative (with the inner kept) times the inner derivative.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: chain-rule -->
<!-- short -->

**An AI says the derivative of sin(x^2) is cos(x^2). Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Multiply by the derivative of the inner. The inner derivative is required.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Outer derivative times inner derivative.

**Check your result.** Derivative of sqrt(x^2 + 1) at x=0? 0. (1/2)(x^2+1)^(-1/2)*2x at 0 is 0.

## The chain rule {#read}
<!-- locator: Full text -->

**How do you differentiate a composition of functions?** Outer derivative times inner derivative.

The chain rule is the outer derivative (with the inner kept) times the inner derivative.

1. Identify the outer and inner functions
2. Differentiate the outer and keep the inner
3. Multiply by the derivative of the inner

**Derivative of (2x + 1)^3 at x=1?** 3(2x+1)^2 * 2 at 1 is 3*9*2 = 54.

Multiply by the derivative of the inner. The inner derivative is required.

**Derivative of sin(3x)?** 3 cos(3x).

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
