---
slug: calc-checkpoint-3
title: 'Checkpoint: Tuning an oven'
objectives:
- What does this training curve rule out?
concepts:
- partial-derivatives
- gradients
- gradient-descent
- step-size
- local-global-minimums
- weight-share
- backpropagation
exercises:
- key: field-01
  concept: partial-derivatives
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Compute ∂/∂x of the function xy, then evaluate at the point (2, 3).
  answer: 3
  tolerance: 0
  reference_answer: y at (2,3) is 3.
  difficulty: 2
- key: field-02
  concept: gradients
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In which direction does the function increase most rapidly?
  options:
  - text: The direction of the gradient
    correct: true
  - text: The opposite of the gradient
    note: Opposite is steepest decrease.
  reference_answer: The gradient points uphill.
  difficulty: 2
- key: field-03
  concept: gradient-descent
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Beginning at 4 with gradient 2 and step size 0.5, what is the updated value?
  answer: 3
  tolerance: 0
  reference_answer: 4 - 0.5*2 = 3.
  difficulty: 2
- key: field-04
  concept: step-size
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The loss increased from 7 to 8 after taking a step. Should this step be accepted? Answer 0 for no.
  answer: 0
  tolerance: 0
  reference_answer: Loss increased, so reject.
  difficulty: 2
- key: field-05
  concept: local-global-minimums
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two runs end at different losses. What does that rule out?
  options:
  - text: That the first is the global minimum
    correct: true
  - text: That gradient descent was used
    note: Different starts explain different basins.
  reference_answer: A lower loss rules out the first being global.
  difficulty: 2
- key: field-06
  concept: weight-share
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Loss = w^2. Partial with respect to w at w=2?
  answer: 4
  tolerance: 0
  reference_answer: 2w at 2 is 4.
  difficulty: 2
- key: field-07
  concept: backpropagation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The network reports an error of 5 and the local slope is 0.2. How large is the signal that updates this parameter?
  answer: 1
  tolerance: 0
  reference_answer: 5 * 0.2 = 1.
  difficulty: 2
- key: field-08
  concept: gradients
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: For the linear function x + 2y, compute the magnitude of its gradient vector.
  answer: 2.236
  tolerance: 0.01
  reference_answer: Gradient (1,2); length sqrt(5) ≈ 2.236.
  difficulty: 2
- key: field-09
  concept: gradient-descent
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Select the parameter change that reduces the loss.
  options:
  - text: Subtract step times gradient
    correct: true
  - text: Add step times gradient
    note: Adding goes uphill.
  reference_answer: Subtract the scaled gradient.
  difficulty: 2
- key: field-10
  concept: step-size
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A huge step increases the loss. What should you do?
  options:
  - text: Reject it and try a smaller step
    correct: true
  - text: Accept it anyway
    note: Accept only if the loss falls.
  reference_answer: Reject a step that raises the loss.
  difficulty: 2
---

## Tuning an oven {#brief}
<!-- locator: Tuning an oven -->

<!-- short -->

**Tuning an oven**

Take ten new decisions in this setting. Work out quantities on paper, and ask which assumption would change each answer. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

What does this training curve rule out?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
