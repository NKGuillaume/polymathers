---
slug: calc-19-the-fundamental-theorem
title: The fundamental theorem
objectives:
- How are the derivative and the integral related?
- Which antiderivative gives the integral?
concepts:
- fundamental-theorem
exercises:
- key: trace
  concept: fundamental-theorem
  kind: check
  dimension: application
  format: order
  prompt: Build the fundamental theorem steps in order.
  items:
  - Find an antiderivative of the rate
  - Evaluate it at the end
  - Subtract the value at the start
  reference_answer: Find an antiderivative of the rate → Evaluate it at the end → Subtract the value at the start
  difficulty: 2
- key: measure
  concept: fundamental-theorem
  kind: check
  dimension: application
  format: numeric
  prompt: Rate is 2x. Antiderivative is x^2. Integral from 1 to 3?
  answer: 8
  tolerance: 0
  reference_answer: 9 - 1 = 8.
  difficulty: 2
- key: repair
  concept: fundamental-theorem
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: The fundamental theorem uses an antiderivative.
  difficulty: 2
  format: fix
  lines:
  - Integral of a rate is the change in the quantity
  - Integral is the derivative of the rate
  - Evaluate the antiderivative at the ends
  wrong: 2
  fix: Integral uses an antiderivative of the rate
  decoys:
  - Differentiate the rate
  replies:
  - piece: Differentiate the rate
    note: That is the wrong direction.
- key: decision
  concept: fundamental-theorem
  kind: check
  dimension: application
  prompt: Which function do you evaluate at the ends?
  reference_answer: An antiderivative of the integrand.
  difficulty: 2
  format: blanks
  text: An {{antiderivative}} of the integrand.
  decoys:
  - the derivative of the integrand
  replies:
  - piece: the derivative of the integrand
    note: That is the wrong direction.
- key: new-case
  concept: fundamental-theorem
  kind: check
  dimension: application
  prompt: Rate is 3. Antiderivative is 3x. Integral from 0 to 4?
  reference_answer: 12 - 0 = 12.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: another-trace
  concept: fundamental-theorem
  kind: check
  dimension: application
  prompt: How are the derivative and the integral related?
  reference_answer: The integral of a derivative recovers the change in the function.
  difficulty: 2
  format: choice
  options:
  - text: Integral of the derivative recovers the change
    correct: true
  - text: They are the same operation
    note: They undo each other.
  case_of: trace
- key: another-measure
  concept: fundamental-theorem
  kind: check
  dimension: application
  format: numeric
  prompt: Rate is x. Antiderivative is x^2 / 2. Integral from 0 to 2?
  answer: 2
  tolerance: 0
  reference_answer: 2 - 0 = 2.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: fundamental-theorem
  kind: check
  dimension: application
  prompt: Which function do you evaluate at the ends?
  reference_answer: An antiderivative of the integrand.
  difficulty: 2
  format: choice
  options:
  - text: An antiderivative of the integrand
    correct: true
  - text: The derivative of the integrand
    note: That is the wrong direction.
  case_of: repair
- key: another-decision
  concept: fundamental-theorem
  kind: check
  dimension: application
  format: numeric
  prompt: Rate is 2x. Antiderivative is x^2. Integral from 1 to 3?
  answer: 8
  tolerance: 0
  reference_answer: 9 - 1 = 8.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: fundamental-theorem
  kind: check
  dimension: application
  prompt: Rate is 4. Integral from 1 to 5 using antiderivative 4x?
  reference_answer: 20 - 4 = 16.
  difficulty: 2
  format: numeric
  answer: 16
  tolerance: 0
  case_of: new-case
- key: count
  concept: fundamental-theorem
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Rate is 2x. Antiderivative is x^2. Integral from 1 to 3?
  reference_answer: 9 - 1 = 8.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{8}}
- key: reason
  concept: fundamental-theorem
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which function do you evaluate at the ends?
  reference_answer: An antiderivative of the integrand.
  difficulty: 3
  format: choice
  options:
  - text: An antiderivative of the integrand
    correct: true
  - text: The derivative of the integrand
    note: That is the wrong direction.
- key: elsewhere
  concept: fundamental-theorem
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Rate is 4. Integral from 1 to 5 using antiderivative 4x?
  reference_answer: 20 - 4 = 16.
  difficulty: 3
  format: numeric
  answer: 16
  tolerance: 0
- key: first
  concept: fundamental-theorem
  kind: end_check
  stage: apply
  dimension: application
  prompt: How are the derivative and the integral related?
  reference_answer: The integral of a derivative recovers the change in the function.
  difficulty: 2
  format: choice
  options:
  - text: Integral of the derivative recovers the change
    correct: true
  - text: They are the same operation
    note: They undo each other.
- key: sequence
  concept: fundamental-theorem
  kind: end_check
  dimension: application
  format: order
  prompt: Put the fundamental theorem steps in order.
  items:
  - Find an antiderivative of the rate
  - Evaluate it at the end
  - Subtract the value at the start
  reference_answer: Find an antiderivative of the rate → Evaluate it at the end → Subtract the value at the start
  difficulty: 2
  stage: apply
---

## The fundamental theorem {#prediction}
<!-- locator: The fundamental theorem -->
<!-- concept: fundamental-theorem -->
<!-- short -->

An AI says the integral of a derivative is the derivative. What boundary values would show that fails?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: fundamental-theorem -->
<!-- short -->

The fundamental theorem says the integral of a rate equals the change in an antiderivative of that rate.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: fundamental-theorem -->
<!-- short -->

**An AI says the integral of a rate is the derivative of the rate. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Integral uses an antiderivative of the rate. Differentiating the rate is the wrong direction.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Evaluate an antiderivative at the ends and subtract.

**Check your result.** Rate is 4. Integral from 1 to 5 using antiderivative 4x? 16. 20 - 4 = 16.

## The fundamental theorem {#read}
<!-- locator: Full text -->

**How are the derivative and the integral related?** The integral of a derivative recovers the change in the function.

The fundamental theorem says the integral of a rate equals the change in an antiderivative of that rate.

1. Find an antiderivative of the rate
2. Evaluate it at the end
3. Subtract the value at the start

**Rate is 2x. Antiderivative is x^2. Integral from 1 to 3?** 9 - 1 = 8.

Integral uses an antiderivative of the rate. Differentiating the rate is the wrong direction.

**Which function do you evaluate at the ends?** An antiderivative of the integrand.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
