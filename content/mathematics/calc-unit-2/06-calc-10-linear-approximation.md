---
slug: calc-10-linear-approximation
title: Linear approximation
objectives:
- How do you approximate a function near a point?
- How far off can the estimate be?
concepts:
- linear-approximation
exercises:
- key: trace
  concept: linear-approximation
  kind: check
  dimension: application
  format: order
  prompt: Build the linear approximation steps in order.
  items:
  - Find the value and the derivative at the point
  - Write the tangent line equation
  - Use the line for nearby values
  reference_answer: Find the value and the derivative at the point → Write the tangent line equation → Use the line for nearby values
  difficulty: 2
- key: measure
  concept: linear-approximation
  kind: check
  dimension: application
  format: numeric
  prompt: Approximate sqrt(4.1) using the tangent at 4. What is the estimate?
  answer: 2.025
  tolerance: 0.001
  reference_answer: f(4)=2, f'=1/(2sqrt(x)) at 4 is 0.25; 2 + 0.25*0.1 = 2.025.
  difficulty: 2
- key: repair
  concept: linear-approximation
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: The approximation is exact only at the point itself.
  difficulty: 2
  format: fix
  lines:
  - The tangent line matches the function and its slope at the point
  - The approximation is exact everywhere
  - Error grows as you move away
  wrong: 1
  fix: The approximation is exact only at the point itself
  decoys:
  - Error is always zero
  replies:
  - piece: Error is always zero
    note: Error grows as you move away.
- key: decision
  concept: linear-approximation
  kind: check
  dimension: application
  prompt: Which estimate is better for a nearby value?
  reference_answer: The one using the tangent line at a close point.
  difficulty: 2
  format: blanks
  text: Use the tangent line at a {{nearby}} point.
  decoys:
  - far away
  replies:
  - piece: far away
    note: Error grows as you move away.
- key: new-case
  concept: linear-approximation
  kind: check
  dimension: application
  prompt: Approximate (1.1)^2 using the tangent at 1. Estimate?
  reference_answer: f(1)=1, f'=2x at 1 is 2; 1 + 2*0.1 = 1.2.
  difficulty: 2
  format: numeric
  answer: 1.2
  tolerance: 0
- key: another-trace
  concept: linear-approximation
  kind: check
  dimension: application
  prompt: How do you approximate a function near a point?
  reference_answer: Use the tangent line at that point.
  difficulty: 2
  format: choice
  options:
  - text: Use the tangent line
    correct: true
  - text: Use the constant value only
    note: That ignores the slope.
  case_of: trace
- key: another-measure
  concept: linear-approximation
  kind: check
  dimension: application
  format: numeric
  prompt: Approximate e^0.1 using the tangent at 0. Estimate?
  answer: 1.1
  tolerance: 0
  reference_answer: f(0)=1, f'=e^x at 0 is 1; 1 + 1*0.1 = 1.1.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: linear-approximation
  kind: check
  dimension: application
  prompt: Which estimate is better for a nearby value?
  reference_answer: The one using the tangent line at a close point.
  difficulty: 2
  format: choice
  options:
  - text: The tangent line at a nearby point
    correct: true
  - text: The value at a far point
    note: Error grows as you move away.
  case_of: repair
- key: another-decision
  concept: linear-approximation
  kind: check
  dimension: application
  format: numeric
  prompt: Approximate sqrt(4.1) using the tangent at 4. What is the estimate?
  answer: 2.025
  tolerance: 0.001
  reference_answer: f(4)=2, f'=1/(2sqrt(x)) at 4 is 0.25; 2 + 0.25*0.1 = 2.025.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: linear-approximation
  kind: check
  dimension: application
  prompt: Approximate ln(1.1) using the tangent at 1. Estimate?
  reference_answer: f(1)=0, f'=1/x at 1 is 1; 0 + 1*0.1 = 0.1.
  difficulty: 2
  format: numeric
  answer: 0.1
  tolerance: 0
  case_of: new-case
- key: count
  concept: linear-approximation
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Approximate sqrt(4.1) using the tangent at 4. What is the estimate?
  reference_answer: f(4)=2, f'=1/(2sqrt(x)) at 4 is 0.25; 2 + 0.25*0.1 = 2.025.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2.025}}
- key: reason
  concept: linear-approximation
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which estimate is better for a nearby value?
  reference_answer: The one using the tangent line at a close point.
  difficulty: 3
  format: choice
  options:
  - text: The tangent line at a nearby point
    correct: true
  - text: The value at a far point
    note: Error grows as you move away.
- key: elsewhere
  concept: linear-approximation
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Approximate ln(1.1) using the tangent at 1. Estimate?
  reference_answer: f(1)=0, f'=1/x at 1 is 1; 0 + 1*0.1 = 0.1.
  difficulty: 3
  format: numeric
  answer: 0.1
  tolerance: 0
- key: first
  concept: linear-approximation
  kind: end_check
  stage: apply
  dimension: application
  prompt: How do you approximate a function near a point?
  reference_answer: Use the tangent line at that point.
  difficulty: 2
  format: choice
  options:
  - text: Use the tangent line
    correct: true
  - text: Use the constant value only
    note: That ignores the slope.
- key: sequence
  concept: linear-approximation
  kind: end_check
  dimension: application
  format: order
  prompt: Put the linear approximation steps in order.
  items:
  - Find the value and the derivative at the point
  - Write the tangent line equation
  - Use the line for nearby values
  reference_answer: Find the value and the derivative at the point → Write the tangent line equation → Use the line for nearby values
  difficulty: 2
  stage: apply
---

## Linear approximation {#prediction}
<!-- locator: Linear approximation -->
<!-- concept: linear-approximation -->
<!-- short -->

An AI says the tangent estimate is exact for all nearby values. What would show it is only an estimate?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: linear-approximation -->
<!-- short -->

The linear approximation is the tangent line: f(a) + f'(a)(x - a). It is exact only at the point itself; error grows as you move away.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: linear-approximation -->
<!-- short -->

**An AI says the tangent line estimate is exact for all nearby values. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The approximation is exact only at the point itself. Error grows as you move away.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Use the tangent line, and know the error grows with distance.

**Check your result.** Approximate ln(1.1) using the tangent at 1. Estimate? 0.1. f(1)=0, f'=1/x at 1 is 1; 0 + 1*0.1 = 0.1.

## Linear approximation {#read}
<!-- locator: Full text -->

**How do you approximate a function near a point?** Use the tangent line at that point.

The linear approximation is the tangent line: f(a) + f'(a)(x - a). It is exact only at the point itself; error grows as you move away.

1. Find the value and the derivative at the point
2. Write the tangent line equation
3. Use the line for nearby values

**Approximate sqrt(4.1) using the tangent at 4. What is the estimate?** f(4)=2, f'=1/(2sqrt(x)) at 4 is 0.25; 2 + 0.25*0.1 = 2.025.

The approximation is exact only at the point itself. Error grows as you move away.

**Which estimate is better for a nearby value?** The one using the tangent line at a close point.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
