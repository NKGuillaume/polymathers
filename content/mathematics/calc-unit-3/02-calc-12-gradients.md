---
slug: calc-12-gradients
title: Gradients
objectives:
- Which direction increases the function fastest?
- What does the gradient vector contain?
concepts:
- gradients
exercises:
- key: trace
  concept: gradients
  kind: check
  dimension: application
  format: order
  prompt: Build the gradient steps in order.
  items:
  - Compute every partial derivative
  - Place them in a vector in variable order
  - The vector points uphill
  reference_answer: Compute every partial derivative → Place them in a vector in variable order → The vector points uphill
  difficulty: 2
- key: measure
  concept: gradients
  kind: check
  dimension: application
  format: numeric
  prompt: f(x,y) = x^2 + y^2. Gradient at (1,1) has length?
  answer: 2.828
  tolerance: 0.01
  reference_answer: Gradient is (2x, 2y) = (2,2); length is sqrt(8) ≈ 2.828.
  difficulty: 2
- key: repair
  concept: gradients
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: The gradient points in the direction of steepest increase.
  difficulty: 2
  format: fix
  lines:
  - Gradient is the vector of partials
  - Gradient points downhill
  - Steepest increase follows the gradient
  wrong: 2
  fix: Gradient points in the direction of steepest increase
  decoys:
  - Gradient is a scalar
  replies:
  - piece: Gradient is a scalar
    note: The gradient is a vector.
- key: decision
  concept: gradients
  kind: check
  dimension: application
  prompt: Which direction increases f fastest?
  reference_answer: The direction of the gradient.
  difficulty: 2
  format: blanks
  text: The direction of the {{gradient}}.
  decoys:
  - opposite of the gradient
  replies:
  - piece: opposite of the gradient
    note: Opposite is steepest decrease.
- key: new-case
  concept: gradients
  kind: check
  dimension: application
  prompt: f(x,y) = x y. Gradient at (2,3)?
  reference_answer: (y, x) = (3, 2).
  difficulty: 2
  format: choice
  options:
  - text: (3, 2)
    correct: true
  - text: (2, 3)
    note: Partials are y and x.
- key: another-trace
  concept: gradients
  kind: check
  dimension: application
  prompt: Which direction increases the function fastest?
  reference_answer: The direction of the gradient.
  difficulty: 2
  format: choice
  options:
  - text: The direction of the gradient
    correct: true
  - text: Any direction with positive partials
    note: The gradient gives the steepest.
  case_of: trace
- key: another-measure
  concept: gradients
  kind: check
  dimension: application
  format: numeric
  prompt: f(x,y) = 3x + 4y. Length of the gradient?
  answer: 5
  tolerance: 0
  reference_answer: Gradient is (3,4); length is 5.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: gradients
  kind: check
  dimension: application
  prompt: Which direction increases f fastest?
  reference_answer: The direction of the gradient.
  difficulty: 2
  format: choice
  options:
  - text: The direction of the gradient
    correct: true
  - text: The opposite of the gradient
    note: Opposite is steepest decrease.
  case_of: repair
- key: another-decision
  concept: gradients
  kind: check
  dimension: application
  format: numeric
  prompt: f(x,y) = x^2 + y^2. Gradient at (1,1) has length?
  answer: 2.828
  tolerance: 0.01
  reference_answer: Gradient is (2x, 2y) = (2,2); length is sqrt(8) ≈ 2.828.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: gradients
  kind: check
  dimension: application
  prompt: f(x,y) = x^2 y. Gradient at (1,1)?
  reference_answer: (2x y, x^2) = (2, 1).
  difficulty: 2
  format: choice
  options:
  - text: (2, 1)
    correct: true
  - text: (1, 2)
    note: Partials are 2xy and x^2.
  case_of: new-case
- key: count
  concept: gradients
  kind: end_check
  stage: recall
  dimension: recall
  prompt: f(x,y) = 3x + 4y. Length of the gradient?
  reference_answer: Gradient is (3,4); length is 5.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: gradients
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which direction increases f fastest?
  reference_answer: The direction of the gradient.
  difficulty: 3
  format: choice
  options:
  - text: The direction of the gradient
    correct: true
  - text: The opposite of the gradient
    note: Opposite is steepest decrease.
- key: elsewhere
  concept: gradients
  kind: end_check
  stage: transfer
  dimension: application
  prompt: f(x,y) = x^2 y. Gradient at (1,1)?
  reference_answer: (2x y, x^2) = (2, 1).
  difficulty: 3
  format: choice
  options:
  - text: (2, 1)
    correct: true
  - text: (1, 2)
    note: Partials are 2xy and x^2.
- key: first
  concept: gradients
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which direction increases the function fastest?
  reference_answer: The direction of the gradient.
  difficulty: 2
  format: choice
  options:
  - text: The direction of the gradient
    correct: true
  - text: Any direction with positive partials
    note: The gradient gives the steepest.
- key: sequence
  concept: gradients
  kind: end_check
  dimension: application
  format: order
  prompt: Put the gradient steps in order.
  items:
  - Compute every partial derivative
  - Place them in a vector in variable order
  - The vector points uphill
  reference_answer: Compute every partial derivative → Place them in a vector in variable order → The vector points uphill
  difficulty: 2
  stage: apply
---

## Gradients {#prediction}
<!-- locator: Gradients -->
<!-- concept: gradients -->
<!-- short -->

An AI says the gradient points toward the nearest minimum. What does the gradient actually point toward?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: gradients -->
<!-- short -->

The gradient is the vector of all partial derivatives. It points in the direction of steepest increase.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: gradients -->
<!-- short -->

**An AI says the gradient points downhill. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The gradient points in the direction of steepest increase. The opposite is steepest decrease.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Follow the gradient to go uphill fastest.

**Check your result.** f(x,y) = x^2 y. Gradient at (1,1)? (2, 1). Partials are 2xy and x^2.

## Gradients {#read}
<!-- locator: Full text -->

**Which direction increases the function fastest?** The direction of the gradient.

The gradient is the vector of all partial derivatives. It points in the direction of steepest increase.

1. Compute every partial derivative
2. Place them in a vector in variable order
3. The vector points uphill

**f(x,y) = 3x + 4y. Length of the gradient?** Gradient is (3,4); length is 5.

The gradient points in the direction of steepest increase. The opposite is steepest decrease.

**Which direction increases f fastest?** The direction of the gradient.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
