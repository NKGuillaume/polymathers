---
slug: calc-24-exponential-and-logarithmic-derivatives
title: Exponential and logarithmic derivatives
objectives:
- What is the derivative of an exponential or a logarithm?
- Which chain rule factor appears?
concepts:
- exp-log-derivatives
exercises:
- key: trace
  concept: exp-log-derivatives
  kind: check
  dimension: application
  format: order
  prompt: Build the derivative of e^(kx) in order.
  items:
  - Write the outer exponential
  - Multiply by the derivative of the inside
  - Get k e^(kx)
  reference_answer: Write the outer exponential → Multiply by the derivative of the inside → Get k e^(kx)
  difficulty: 2
- key: measure
  concept: exp-log-derivatives
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of ln(x) at x=2?
  answer: 0.5
  tolerance: 0
  reference_answer: 1/x at 2 is 0.5.
  difficulty: 2
- key: repair
  concept: exp-log-derivatives
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Derivative of ln(x) is 1/x.
  difficulty: 2
  format: fix
  lines:
  - Derivative of e^x is e^x
  - Derivative of ln(x) is ln(x)
  - Derivative of ln(x) is 1/x
  wrong: 2
  fix: Derivative of ln(x) is 1/x
  decoys:
  - Derivative of ln is ln
  replies:
  - piece: Derivative of ln is ln
    note: That is not the rule.
- key: decision
  concept: exp-log-derivatives
  kind: check
  dimension: application
  prompt: What is the derivative of ln(x)?
  reference_answer: 1/x.
  difficulty: 2
  format: blanks
  text: {{1/x}}.
  decoys:
  - ln(x)
  replies:
  - piece: ln(x)
    note: That is the function, not its derivative.
- key: new-case
  concept: exp-log-derivatives
  kind: check
  dimension: application
  prompt: Derivative of e^(3x) at x=0?
  reference_answer: 3.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: another-trace
  concept: exp-log-derivatives
  kind: check
  dimension: application
  prompt: What is the derivative of an exponential or a logarithm?
  reference_answer: Derivative of e^(kx) is k e^(kx); derivative of ln(x) is 1/x.
  difficulty: 2
  format: choice
  options:
  - text: k e^(kx) and 1/x
    correct: true
  - text: The function itself in both cases
    note: Only pure e^x has that property.
  case_of: trace
- key: another-measure
  concept: exp-log-derivatives
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of ln(4x) at x=1?
  answer: 1
  tolerance: 0
  reference_answer: 1/x at 1 is 1.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: exp-log-derivatives
  kind: check
  dimension: application
  prompt: What is the derivative of ln(x)?
  reference_answer: 1/x.
  difficulty: 2
  format: choice
  options:
  - text: 1/x
    correct: true
  - text: ln(x)
    note: That is the function, not its derivative.
  case_of: repair
- key: another-decision
  concept: exp-log-derivatives
  kind: check
  dimension: application
  format: numeric
  prompt: Derivative of ln(x) at x=2?
  answer: 0.5
  tolerance: 0
  reference_answer: 1/x at 2 is 0.5.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: exp-log-derivatives
  kind: check
  dimension: application
  prompt: Derivative of e^(kx) at x=0?
  reference_answer: k.
  difficulty: 2
  format: numeric
  answer: k
  tolerance: 0
  case_of: new-case
- key: count
  concept: exp-log-derivatives
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Derivative of ln(x) at x=2?
  reference_answer: 1/x at 2 is 0.5.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{0.5}}
- key: reason
  concept: exp-log-derivatives
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What is the derivative of ln(x)?
  reference_answer: 1/x.
  difficulty: 3
  format: choice
  options:
  - text: 1/x
    correct: true
  - text: ln(x)
    note: That is the function, not its derivative.
- key: elsewhere
  concept: exp-log-derivatives
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Derivative of e^(kx) at x=0?
  reference_answer: k.
  difficulty: 3
  format: numeric
  answer: k
  tolerance: 0
- key: first
  concept: exp-log-derivatives
  kind: end_check
  stage: apply
  dimension: application
  prompt: What is the derivative of an exponential or a logarithm?
  reference_answer: Derivative of e^(kx) is k e^(kx); derivative of ln(x) is 1/x.
  difficulty: 2
  format: choice
  options:
  - text: k e^(kx) and 1/x
    correct: true
  - text: The function itself in both cases
    note: Only pure e^x has that property.
- key: sequence
  concept: exp-log-derivatives
  kind: end_check
  dimension: application
  format: order
  prompt: Put the derivative of e^(kx) in order.
  items:
  - Write the outer exponential
  - Multiply by the derivative of the inside
  - Get k e^(kx)
  reference_answer: Write the outer exponential → Multiply by the derivative of the inside → Get k e^(kx)
  difficulty: 2
  stage: apply
---

## Exponential and logarithmic derivatives {#prediction}
<!-- locator: Exponential and logarithmic derivatives -->
<!-- concept: exp-log-derivatives -->
<!-- short -->

What is the derivative of an exponential or a logarithm?

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: exp-log-derivatives -->
<!-- short -->

The derivative of e^(kx) is k e^(kx). The derivative of ln(x) is 1/x. The chain rule supplies the extra factor.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: exp-log-derivatives -->
<!-- short -->

**An AI says the derivative of ln(x) is ln(x). Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Derivative of ln(x) is 1/x. That is not the function itself.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Apply the chain rule to exponentials and use 1/x for the logarithm.

**Check your result.** Derivative of e^(kx) at x=0? k. k e^(kx) at 0 is k.

## Exponential and logarithmic derivatives {#read}
<!-- locator: Full text -->

**What is the derivative of an exponential or a logarithm?** Derivative of e^(kx) is k e^(kx); derivative of ln(x) is 1/x.

The derivative of e^(kx) is k e^(kx). The derivative of ln(x) is 1/x. The chain rule supplies the extra factor.

1. Write the outer exponential
2. Multiply by the derivative of the inside
3. Get k e^(kx)

**Derivative of ln(x) at x=2?** 1/x at 2 is 0.5.

Derivative of ln(x) is 1/x. That is not the function itself.

**What is the derivative of ln(x)?** 1/x.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
