---
slug: calc-08-finding-a-minimum
title: Finding a minimum
objectives:
- Where does a function reach a local minimum?
- Is a critical point really a minimum?
concepts:
- critical-points
- minimums
exercises:
- key: trace
  concept: critical-points
  kind: check
  dimension: application
  format: order
  prompt: Build the steps to find a candidate minimum in order.
  items:
  - Take the derivative
  - Set it equal to zero
  - Solve for the critical points
  reference_answer: Take the derivative → Set it equal to zero → Solve for the critical points
  difficulty: 2
- key: measure
  concept: minimums
  kind: check
  dimension: application
  format: numeric
  prompt: f(x) = x^2 - 4x + 5. Critical point is at x = ?
  answer: 2
  tolerance: 0
  reference_answer: Derivative 2x - 4 = 0 at x = 2.
  difficulty: 2
- key: repair
  concept: minimums
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: A critical point is not automatically a minimum.
  difficulty: 2
  format: fix
  lines:
  - Set the derivative to zero
  - Every critical point is a minimum
  - Check the sign change or second derivative
  wrong: 1
  fix: Not every critical point is a minimum
  decoys:
  - Ignore the endpoints
  replies:
  - piece: Ignore the endpoints
    note: Endpoints can be lower.
- key: decision
  concept: minimums
  kind: check
  dimension: application
  prompt: Is this flat spot really the bottom?
  reference_answer: Check the second derivative or nearby values.
  difficulty: 2
  format: blanks
  text: A critical point is a minimum only if {{the function increases on both sides}}.
  decoys:
  - the derivative is zero
  replies:
  - piece: the derivative is zero
    note: That only finds candidates.
- key: new-case
  concept: minimums
  kind: check
  dimension: application
  prompt: f(x) = x^3. Critical point at 0. Is it a minimum?
  reference_answer: No; it changes from decreasing to increasing but is not a local min.
  difficulty: 2
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes
    note: The function decreases then increases through 0 but 0 is an inflection.
- key: another-trace
  concept: critical-points
  kind: check
  dimension: application
  prompt: Where does a function reach a local minimum?
  reference_answer: At a critical point where the derivative changes from negative to positive.
  difficulty: 2
  format: choice
  options:
  - text: Where the derivative changes from - to +
    correct: true
  - text: Wherever the derivative is zero
    note: Not every critical point is a min.
  case_of: trace
- key: another-measure
  concept: minimums
  kind: check
  dimension: application
  format: numeric
  prompt: f(x) = x^2 + 2x. Critical point at x = ?
  answer: -1
  tolerance: 0
  reference_answer: 2x + 2 = 0 at x = -1.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: minimums
  kind: check
  dimension: application
  prompt: Is this flat spot really the bottom?
  reference_answer: Check the second derivative or nearby values.
  difficulty: 2
  format: choice
  options:
  - text: Check nearby values or the second derivative
    correct: true
  - text: The derivative is zero, so yes
    note: That only finds candidates.
  case_of: repair
- key: another-decision
  concept: minimums
  kind: check
  dimension: application
  format: numeric
  prompt: f(x) = x^2 - 4x + 5. Critical point is at x = ?
  answer: 2
  tolerance: 0
  reference_answer: Derivative 2x - 4 = 0 at x = 2.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: minimums
  kind: check
  dimension: application
  prompt: f(x) = -x^2. Critical point at 0. Is it a minimum?
  reference_answer: No; it is a maximum.
  difficulty: 2
  format: choice
  options:
  - text: No, it is a maximum
    correct: true
  - text: Yes
    note: The parabola opens downward.
  case_of: new-case
- key: count
  concept: minimums
  kind: end_check
  stage: recall
  dimension: recall
  prompt: f(x) = x^2 - 4x + 5. Critical point is at x = ?
  reference_answer: Derivative 2x - 4 = 0 at x = 2.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: minimums
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Is this flat spot really the bottom?
  reference_answer: Check the second derivative or nearby values.
  difficulty: 3
  format: choice
  options:
  - text: Check nearby values or the second derivative
    correct: true
  - text: The derivative is zero, so yes
    note: That only finds candidates.
- key: elsewhere
  concept: minimums
  kind: end_check
  stage: transfer
  dimension: application
  prompt: f(x) = -x^2. Critical point at 0. Is it a minimum?
  reference_answer: No; it is a maximum.
  difficulty: 3
  format: choice
  options:
  - text: No, it is a maximum
    correct: true
  - text: Yes
    note: The parabola opens downward.
- key: first
  concept: critical-points
  kind: end_check
  stage: apply
  dimension: application
  prompt: Where does a function reach a local minimum?
  reference_answer: At a critical point where the derivative changes from negative to positive.
  difficulty: 2
  format: choice
  options:
  - text: Where the derivative changes from - to +
    correct: true
  - text: Wherever the derivative is zero
    note: Not every critical point is a min.
- key: sequence
  concept: critical-points
  kind: end_check
  dimension: application
  format: order
  prompt: Put the steps to find a candidate minimum in order.
  items:
  - Take the derivative
  - Set it equal to zero
  - Solve for the critical points
  reference_answer: Take the derivative → Set it equal to zero → Solve for the critical points
  difficulty: 2
  stage: apply
- key: critical-points-contrast
  concept: critical-points
  kind: end_check
  stage: distinguish
  dimension: application
  difficulty: 3
  prompt: A smooth curve has zero slope at an interior point. Which extra evidence identifies a local
    minimum?
  reference_answer: A change from decreasing to increasing puts nearby values above the central value.
  format: choice
  options:
  - text: Slope changes from negative to positive
    correct: true
  - text: Slope stays positive on both sides
    note: A change from decreasing to increasing puts nearby values above the central value.
- key: critical-points-field
  concept: critical-points
  kind: end_check
  stage: transfer
  dimension: application
  difficulty: 3
  prompt: A shop’s daily cost has derivative 2q − 14 for production q between 0 and 20. Which quantity
    minimizes cost?
  reference_answer: The derivative changes from negative to positive at seven.
  format: numeric
  answer: 7.0
  tolerance: 0
---

## Finding a minimum {#prediction}
<!-- locator: Finding a minimum -->
<!-- concept: critical-points -->
<!-- short -->

An AI says a flat spot is the minimum. What nearby value would prove it wrong?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: critical-points -->
<!-- short -->

Critical points are where the derivative is zero or undefined. A local minimum occurs where the derivative changes from negative to positive.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: minimums -->
<!-- short -->

**An AI says the critical point is the minimum because the derivative is zero. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A critical point is not automatically a minimum. Check the sign change or second derivative.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Check nearby values or the second derivative before calling it the bottom.

**Check your result.** f(x) = -x^2. Critical point at 0. Is it a minimum? No, it is a maximum. The parabola opens downward.

## Finding a minimum {#read}
<!-- locator: Full text -->

**Is this flat spot really the bottom?** Check nearby values or the second derivative.

Critical points are where the derivative is zero or undefined. A local minimum occurs where the derivative changes from negative to positive.

1. Take the derivative
2. Set it equal to zero
3. Solve for the critical points

**f(x) = x^2 - 4x + 5. Critical point is at x = ?** Derivative 2x - 4 = 0 at x = 2.

A critical point is not automatically a minimum. Check the sign change or second derivative.

**Is this flat spot really the bottom?** Check the second derivative or nearby values.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
