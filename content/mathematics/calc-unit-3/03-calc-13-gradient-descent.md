---
slug: calc-13-gradient-descent
title: Gradient descent
objectives:
- How do you move downhill using the gradient?
- What does one step of gradient descent do?
concepts:
- gradient-descent
exercises:
- key: trace
  concept: gradient-descent
  kind: check
  dimension: application
  format: order
  prompt: Build one gradient descent step in order.
  items:
  - Compute the gradient at the current point
  - Multiply by the step size
  - Subtract from the current point
  reference_answer: Compute the gradient at the current point → Multiply by the step size → Subtract from the current point
  difficulty: 2
- key: measure
  concept: gradient-descent
  kind: check
  dimension: application
  format: numeric
  prompt: Start at (2,0), gradient is (4,0), step size 0.1. New x?
  answer: 1.6
  tolerance: 0
  reference_answer: 2 - 0.1*4 = 1.6.
  difficulty: 2
- key: repair
  concept: gradient-descent
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Gradient descent subtracts the scaled gradient.
  difficulty: 2
  format: fix
  lines:
  - Compute the gradient
  - Add the scaled gradient to go downhill
  - Subtract to go downhill
  wrong: 1
  fix: Subtract the scaled gradient to go downhill
  decoys:
  - Add to minimize
  replies:
  - piece: Add to minimize
    note: Adding goes uphill.
- key: decision
  concept: gradient-descent
  kind: check
  dimension: application
  prompt: Which update moves downhill?
  reference_answer: Subtract the step size times the gradient.
  difficulty: 2
  format: blanks
  text: New point = old point {{minus}} step * gradient.
  decoys:
  - plus
  replies:
  - piece: plus
    note: Plus goes uphill.
- key: new-case
  concept: gradient-descent
  kind: check
  dimension: application
  prompt: Start at 3, derivative is 6, step size 0.5. New value?
  reference_answer: 3 - 0.5*6 = 0.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: another-trace
  concept: gradient-descent
  kind: check
  dimension: application
  prompt: How do you move downhill using the gradient?
  reference_answer: Subtract the scaled gradient.
  difficulty: 2
  format: choice
  options:
  - text: Subtract the scaled gradient
    correct: true
  - text: Add the scaled gradient
    note: Adding goes uphill.
  case_of: trace
- key: another-measure
  concept: gradient-descent
  kind: check
  dimension: application
  format: numeric
  prompt: Start at 5, derivative is -2, step size 1. New value?
  answer: 7
  tolerance: 0
  reference_answer: 5 - 1*(-2) = 7.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: gradient-descent
  kind: check
  dimension: application
  prompt: Which update moves downhill?
  reference_answer: Subtract the step size times the gradient.
  difficulty: 2
  format: choice
  options:
  - text: Subtract step * gradient
    correct: true
  - text: Add step * gradient
    note: Adding goes uphill.
  case_of: repair
- key: another-decision
  concept: gradient-descent
  kind: check
  dimension: application
  format: numeric
  prompt: Start at (2,0), gradient is (4,0), step size 0.1. New x?
  answer: 1.6
  tolerance: 0
  reference_answer: 2 - 0.1*4 = 1.6.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: gradient-descent
  kind: check
  dimension: application
  prompt: Start at (1,1), gradient is (2,2), step size 0.25. New point?
  reference_answer: (1,1) - 0.25*(2,2) = (0.5, 0.5).
  difficulty: 2
  format: choice
  options:
  - text: (0.5, 0.5)
    correct: true
  - text: (1.5, 1.5)
    note: Subtract, do not add.
  case_of: new-case
- key: count
  concept: gradient-descent
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Start at (2,0), gradient is (4,0), step size 0.1. New x?
  reference_answer: 2 - 0.1*4 = 1.6.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{1.6}}
- key: reason
  concept: gradient-descent
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which update moves downhill?
  reference_answer: Subtract the step size times the gradient.
  difficulty: 3
  format: choice
  options:
  - text: Subtract step * gradient
    correct: true
  - text: Add step * gradient
    note: Adding goes uphill.
- key: elsewhere
  concept: gradient-descent
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Start at (1,1), gradient is (2,2), step size 0.25. New point?
  reference_answer: (1,1) - 0.25*(2,2) = (0.5, 0.5).
  difficulty: 3
  format: choice
  options:
  - text: (0.5, 0.5)
    correct: true
  - text: (1.5, 1.5)
    note: Subtract, do not add.
- key: first
  concept: gradient-descent
  kind: end_check
  stage: apply
  dimension: application
  prompt: How do you move downhill using the gradient?
  reference_answer: Subtract the scaled gradient.
  difficulty: 2
  format: choice
  options:
  - text: Subtract the scaled gradient
    correct: true
  - text: Add the scaled gradient
    note: Adding goes uphill.
- key: sequence
  concept: gradient-descent
  kind: end_check
  dimension: application
  format: order
  prompt: Put one gradient descent step in order.
  items:
  - Compute the gradient at the current point
  - Multiply by the step size
  - Subtract from the current point
  reference_answer: Compute the gradient at the current point → Multiply by the step size → Subtract from the current point
  difficulty: 2
  stage: apply
---

## Gradient descent {#prediction}
<!-- locator: Gradient descent -->
<!-- concept: gradient-descent -->
<!-- short -->

An AI takes a step in the gradient direction and says the loss must fall. What step size would make that fail?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: gradient-descent -->
<!-- short -->

Gradient descent updates the point by subtracting the step size times the gradient. This moves downhill.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: gradient-descent -->
<!-- short -->

**An AI says to add the gradient to minimize. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Gradient descent subtracts the scaled gradient. Adding goes uphill.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Subtract the scaled gradient to go downhill.

**Check your result.** Start at (1,1), gradient is (2,2), step size 0.25. New point? (0.5, 0.5). Subtract, do not add.

## Gradient descent {#read}
<!-- locator: Full text -->

**How do you move downhill using the gradient?** Subtract the scaled gradient.

Gradient descent updates the point by subtracting the step size times the gradient. This moves downhill.

1. Compute the gradient at the current point
2. Multiply by the step size
3. Subtract from the current point

**Start at (2,0), gradient is (4,0), step size 0.1. New x?** 2 - 0.1*4 = 1.6.

Gradient descent subtracts the scaled gradient. Adding goes uphill.

**Which update moves downhill?** Subtract the step size times the gradient.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
