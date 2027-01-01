---
slug: calc-checkpoint-2
title: 'Checkpoint: A hiking trail'
objectives:
- Is this flat spot really the bottom?
concepts:
- power-rule
- product-rule
- chain-rule
- minimums
- second-derivative-test
- linear-approximation
exercises:
- key: field-01
  concept: power-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of 2x^3 at x=1?
  answer: 6
  tolerance: 0
  reference_answer: 6x^2 at 1 is 6.
  difficulty: 2
- key: field-02
  concept: product-rule
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Derivative of x * cos(x)?
  options:
  - text: cos(x) - x sin(x)
    correct: true
  - text: -sin(x) only
    note: Missing the product rule terms.
  reference_answer: cos(x) - x sin(x).
  difficulty: 2
- key: field-03
  concept: chain-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of (3x)^2 at x=1?
  answer: 18
  tolerance: 0
  reference_answer: 2*(3x)*3 at 1 is 18.
  difficulty: 2
- key: field-04
  concept: minimums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: f(x) = x^2 - 6x. Critical point at x = ?
  answer: 3
  tolerance: 0
  reference_answer: 2x - 6 = 0 at x = 3.
  difficulty: 2
- key: field-05
  concept: second-derivative-test
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Second derivative at a critical point is positive. What is it?
  options:
  - text: A local minimum
    correct: true
  - text: A local maximum
    note: Positive means concave up, a minimum.
  reference_answer: Positive second derivative means a local minimum.
  difficulty: 2
- key: field-06
  concept: linear-approximation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Approximate (1.05)^2 using the tangent at 1. Estimate?
  answer: 1.1
  tolerance: 0
  reference_answer: 1 + 2*0.05 = 1.1.
  difficulty: 2
- key: field-07
  concept: power-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of 5x^2 + 3 at x=2?
  answer: 20
  tolerance: 0
  reference_answer: 10x at 2 is 20.
  difficulty: 2
- key: field-08
  concept: minimums
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Critical point where nearby values are higher. Is it a minimum?
  options:
  - text: Yes
    correct: true
  - text: No, it is a maximum
    note: Higher nearby means a local min.
  reference_answer: Higher nearby values mean a local minimum.
  difficulty: 2
- key: field-09
  concept: chain-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of sin(2x) at x=0?
  answer: 2
  tolerance: 0
  reference_answer: 2 cos(2x) at 0 is 2.
  difficulty: 2
- key: field-10
  concept: second-derivative-test
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Second derivative is zero at the critical point. Is the test conclusive?
  options:
  - text: No
    correct: true
  - text: Yes, it is a minimum
    note: Zero is inconclusive.
  reference_answer: Zero second derivative is inconclusive.
  difficulty: 2
---

## A hiking trail {#brief}
<!-- locator: A hiking trail -->

<!-- short -->

**A hiking trail**

Take ten new decisions in this setting. Work out quantities on paper, and ask which assumption would change each answer. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

Is this flat spot really the bottom?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
