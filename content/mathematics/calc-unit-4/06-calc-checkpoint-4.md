---
slug: calc-checkpoint-4
title: 'Checkpoint: A leaking water tank'
objectives:
- How wrong could this total be?
concepts:
- integrals
- fundamental-theorem
- riemann-sums
- integral-error
exercises:
- key: field-01
  concept: integrals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Leak rate constant 2 liters per minute for 10 minutes. Total leaked?
  answer: 20
  tolerance: 0
  reference_answer: 2 * 10 = 20.
  difficulty: 2
- key: field-02
  concept: fundamental-theorem
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "In the integration checkpoint, Rate is 2t. Antiderivative is t^2. Total from t=0 to t=3?"
  answer: 9
  tolerance: 0
  reference_answer: 9 - 0 = 9.
  difficulty: 2
- key: field-03
  concept: riemann-sums
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two rectangular regions each five units wide have heights one and three. Compute their combined area.
  answer: 20
  tolerance: 0
  reference_answer: 1*5 + 3*5 = 20.
  difficulty: 2
- key: field-04
  concept: integral-error
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The largest slope is 3 and each slice is four units wide, with its height read at the left edge. Bound the possible discrepancy for a single slice.
  answer: 24
  tolerance: 0
  reference_answer: 3 * 4 = 12 is the most the height can change. Half of 12 * 4 is 24.
  difficulty: 2
- key: field-05
  concept: integrals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The region under a leak-rate graph represents which accumulated quantity?"
  options:
  - text: Total water leaked
    correct: true
  - text: The average leak rate
    note: Area gives the total volume.
  reference_answer: Area under the rate is the total leaked.
  difficulty: 2
- key: field-06
  concept: fundamental-theorem
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: To recover the net change, which antiderivative expression is computed at the interval boundaries?
  options:
  - text: An antiderivative of the rate
    correct: true
  - text: The derivative of the rate
    note: Wrong direction.
  reference_answer: Evaluate an antiderivative at the ends.
  difficulty: 2
- key: field-07
  concept: riemann-sums
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Selecting the height at the midpoint of each slice often improves accuracy. Why?"
  options:
  - text: Midpoint of each strip
    correct: true
  - text: Always the left endpoint
    note: Midpoint is usually better.
  reference_answer: Midpoint often reduces error.
  difficulty: 2
- key: field-08
  concept: integral-error
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "What is a reasonable upper bound on the discrepancy between the strip sum and the true area?"
  options:
  - text: At most the error bound
    correct: true
  - text: Always exact
    note: Strips are estimates.
  reference_answer: For each strip, at most half the largest slope times the width squared.
  difficulty: 2
- key: field-09
  concept: integrals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "Three rectangular slices each two units wide all have height four. Compute their combined area."
  answer: 24
  tolerance: 0
  reference_answer: 4 * 2 * 3 = 24.
  difficulty: 2
- key: field-10
  concept: integral-error
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: If every peak height is double the average height, by what factor does a peak-based estimate exceed the true area?
  answer: 2
  tolerance: 0
  reference_answer: Using peak doubles the total.
  difficulty: 2
---

## A leaking water tank {#brief}
<!-- locator: A leaking water tank -->

<!-- short -->

**A leaking water tank**

Take ten new decisions in this setting. Work out quantities on paper, and ask which assumption would change each answer. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

How wrong could this total be?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
