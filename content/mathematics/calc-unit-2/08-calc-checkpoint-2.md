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
  prompt: "For the review question, Evaluate the derivative of 2x³ at the point x = 1."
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
  prompt: "A product of the identity function and the cosine function needs its rate of change. Which expression is correct?"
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
  prompt: A quantity is the square of three times the input. Find its rate of change and report the number when the input equals one.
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
  prompt: Solve for the x-value where the derivative of f(x) = x² - 6x equals zero.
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
  prompt: When the second derivative test yields a positive value at a stationary point, what kind of extremum is present?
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
  prompt: "For the review question, Use the tangent line at 1 to approximate (1.05)²."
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
  prompt: Compute the derivative of 5x² + 3 and evaluate it at x = 2.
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
  prompt: At a critical point all nearby function values are higher. Is this a local minimum?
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
  prompt: Differentiate the composition sin(2x) using the chain rule and compute the value at the origin.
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
  prompt: The second derivative vanishes at a critical point. Does the second derivative test decide the classification?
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
