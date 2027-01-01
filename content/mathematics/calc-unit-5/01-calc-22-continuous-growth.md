---
slug: calc-22-continuous-growth
title: Continuous growth
objectives:
- What does continuous growth mean?
- Which rate stays proportional to the current amount?
concepts:
- continuous-growth
exercises:
- key: trace
  concept: continuous-growth
  kind: check
  dimension: application
  format: order
  prompt: Build continuous growth in order.
  items:
  - The rate of change is proportional to the current amount
  - Write dy/dt = k y
  - The solution is exponential
  reference_answer: The rate of change is proportional to the current amount → Write dy/dt = k y → The solution is exponential
  difficulty: 2
- key: measure
  concept: continuous-growth
  kind: check
  dimension: application
  format: numeric
  prompt: y = 100, k = 0.1. Instantaneous rate of change?
  answer: 10
  tolerance: 0
  reference_answer: 0.1 * 100 = 10.
  difficulty: 2
- key: repair
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Continuous growth has rate proportional to current amount.
  difficulty: 2
  format: fix
  lines:
  - Rate equals k times current amount
  - Rate is constant no matter the amount
  - Larger amount grows faster
  wrong: 2
  fix: Rate is proportional to current amount
  decoys:
  - Rate is fixed
  replies:
  - piece: Rate is fixed
    note: Fixed rate is linear, not exponential.
- key: decision
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: Which equation describes continuous growth?
  reference_answer: dy/dt = k y.
  difficulty: 2
  format: blanks
  text: dy/dt = {{k y}}.
  decoys:
  - k
  replies:
  - piece: k
    note: That is a constant rate.
- key: new-case
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: y = 50, k = 0.2. Instantaneous rate?
  reference_answer: 0.2 * 50 = 10.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
- key: another-trace
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: What does continuous growth mean?
  reference_answer: The rate is always proportional to the current amount.
  difficulty: 2
  format: choice
  options:
  - text: Rate proportional to current amount
    correct: true
  - text: Rate is constant
    note: Constant rate is linear growth.
  case_of: trace
- key: another-measure
  concept: continuous-growth
  kind: check
  dimension: application
  format: numeric
  prompt: y = 200, k = -0.05. Instantaneous rate?
  answer: -10
  tolerance: 0
  reference_answer: -0.05 * 200 = -10.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: Which equation describes continuous growth?
  reference_answer: dy/dt = k y.
  difficulty: 2
  format: choice
  options:
  - text: dy/dt = k y
    correct: true
  - text: dy/dt = k
    note: That is a constant rate.
  case_of: repair
- key: another-decision
  concept: continuous-growth
  kind: check
  dimension: application
  format: numeric
  prompt: y = 100, k = 0.1. Instantaneous rate of change?
  answer: 10
  tolerance: 0
  reference_answer: 0.1 * 100 = 10.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: continuous-growth
  kind: check
  dimension: application
  prompt: Amount doubles, k stays the same. What happens to the rate?
  reference_answer: The rate doubles.
  difficulty: 2
  format: choice
  options:
  - text: The rate doubles
    correct: true
  - text: The rate stays the same
    note: Rate is proportional to amount.
  case_of: new-case
- key: count
  concept: continuous-growth
  kind: end_check
  stage: recall
  dimension: recall
  prompt: y = 100, k = 0.1. Instantaneous rate of change?
  reference_answer: 0.1 * 100 = 10.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{10}}
- key: reason
  concept: continuous-growth
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which equation describes continuous growth?
  reference_answer: dy/dt = k y.
  difficulty: 3
  format: choice
  options:
  - text: dy/dt = k y
    correct: true
  - text: dy/dt = k
    note: That is a constant rate.
- key: elsewhere
  concept: continuous-growth
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Amount doubles, k stays the same. What happens to the rate?
  reference_answer: The rate doubles.
  difficulty: 3
  format: choice
  options:
  - text: The rate doubles
    correct: true
  - text: The rate stays the same
    note: Rate is proportional to amount.
- key: first
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  prompt: What does continuous growth mean?
  reference_answer: The rate is always proportional to the current amount.
  difficulty: 2
  format: choice
  options:
  - text: Rate proportional to current amount
    correct: true
  - text: Rate is constant
    note: Constant rate is linear growth.
- key: sequence
  concept: continuous-growth
  kind: end_check
  dimension: application
  format: order
  prompt: Put continuous growth in order.
  items:
  - The rate of change is proportional to the current amount
  - Write dy/dt = k y
  - The solution is exponential
  reference_answer: The rate of change is proportional to the current amount → Write dy/dt = k y → The solution is exponential
  difficulty: 2
  stage: apply
---

## Continuous growth {#prediction}
<!-- locator: Continuous growth -->
<!-- concept: continuous-growth -->
<!-- short -->

What does continuous growth mean?

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: continuous-growth -->
<!-- short -->

Continuous growth means the rate of change is proportional to the current amount: dy/dt = k y. The solution is exponential.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: continuous-growth -->
<!-- short -->

**An AI says the growth rate is constant no matter the amount. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Rate is proportional to current amount. A fixed rate is linear, not exponential.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Check whether the rate scales with the amount.

**Check your result.** Amount doubles, k stays the same. What happens to the rate? The rate doubles. Rate is proportional to amount.

## Continuous growth {#read}
<!-- locator: Full text -->

**What does continuous growth mean?** The rate is always proportional to the current amount.

Continuous growth means the rate of change is proportional to the current amount: dy/dt = k y. The solution is exponential.

1. The rate of change is proportional to the current amount
2. Write dy/dt = k y
3. The solution is exponential

**y = 100, k = 0.1. Instantaneous rate of change?** 0.1 * 100 = 10.

Rate is proportional to current amount. A fixed rate is linear, not exponential.

**Which equation describes continuous growth?** dy/dt = k y.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
