---
slug: calc-03-the-derivative
title: "The derivative: change at one moment"
objectives:
- What does the average rate become as the interval shrinks to zero?
- What units does the derivative have?
concepts:
- derivative
exercises:
- key: trace
  concept: derivative
  kind: check
  dimension: application
  format: order
  prompt: Build the steps that turn average rates into a derivative.
  items:
  - Compute average rates over smaller intervals
  - Watch where the averages head
  - Take the limit as the interval goes to zero
  reference_answer: Compute average rates over smaller intervals → Watch where the averages head → Take the limit as the interval goes to zero
  difficulty: 2
- key: measure
  concept: derivative
  kind: check
  dimension: application
  format: numeric
  prompt: Average rates over shrinking intervals head toward 4. What is the derivative?
  answer: 4
  tolerance: 0
  reference_answer: The limit of the averages is the derivative.
  difficulty: 2
- key: repair
  concept: derivative
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Derivative of position is velocity, not acceleration.
  difficulty: 2
  format: fix
  lines:
  - The derivative is the limit of average rates
  - Derivative of position is acceleration
  - Units of the derivative of position are meters per second
  wrong: 2
  fix: Derivative of position is velocity
  decoys:
  - Units are meters squared
  replies:
  - piece: Units are meters squared
    note: Rate of change of position is velocity (m/s).
- key: decision
  concept: derivative
  kind: check
  dimension: application
  prompt: Position is in meters, time in seconds. What units does the derivative have?
  reference_answer: Derivative of position is velocity (m/s).
  difficulty: 2
  format: blanks
  text: The units are {{meters per second}}.
  decoys:
  - meters
  replies:
  - piece: meters
    note: Rate of change of position is velocity.
- key: new-case
  concept: derivative
  kind: check
  dimension: application
  prompt: Average rates head toward 7 as the interval shrinks. What is the derivative?
  reference_answer: The limit is 7.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: another-trace
  concept: derivative
  kind: check
  dimension: application
  prompt: What does the average rate become as the interval shrinks to zero?
  reference_answer: The derivative is the limit of the average rates.
  difficulty: 2
  format: choice
  options:
  - text: The derivative
    correct: true
  - text: Zero always
    note: The limit need not be zero.
  case_of: trace
- key: another-measure
  concept: derivative
  kind: check
  dimension: application
  format: numeric
  prompt: Average rates head toward -2. What is the derivative?
  answer: -2
  tolerance: 0
  reference_answer: The limit is -2.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: derivative
  kind: check
  dimension: application
  prompt: Position is in meters, time in seconds. What units does the derivative have?
  reference_answer: Derivative of position is velocity (m/s).
  difficulty: 2
  format: choice
  options:
  - text: meters per second
    correct: true
  - text: meters
    note: Rate of change of position is velocity.
  case_of: repair
- key: another-decision
  concept: derivative
  kind: check
  dimension: application
  format: numeric
  prompt: Average rates over shrinking intervals head toward 4. What is the derivative?
  answer: 4
  tolerance: 0
  reference_answer: The limit of the averages is the derivative.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: derivative
  kind: check
  dimension: application
  prompt: Average rates head toward 0.5. What is the derivative?
  reference_answer: The limit is 0.5.
  difficulty: 2
  format: numeric
  answer: 0.5
  tolerance: 0
  case_of: new-case
- key: count
  concept: derivative
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Average rates over shrinking intervals head toward 4. What is the derivative?
  reference_answer: The limit of the averages is the derivative.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{4}}
- key: reason
  concept: derivative
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Position is in meters, time in seconds. What units does the derivative have?
  reference_answer: Derivative of position is velocity (m/s).
  difficulty: 3
  format: choice
  options:
  - text: meters per second
    correct: true
  - text: meters
    note: Rate of change of position is velocity.
- key: elsewhere
  concept: derivative
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Average rates head toward 0.5. What is the derivative?
  reference_answer: The limit is 0.5.
  difficulty: 3
  format: numeric
  answer: 0.5
  tolerance: 0
- key: first
  concept: derivative
  kind: end_check
  stage: apply
  dimension: application
  prompt: What does the average rate become as the interval shrinks to zero?
  reference_answer: The derivative is the limit of the average rates.
  difficulty: 2
  format: choice
  options:
  - text: The derivative
    correct: true
  - text: Zero always
    note: The limit need not be zero.
- key: sequence
  concept: derivative
  kind: end_check
  dimension: application
  format: order
  prompt: Put the steps that turn average rates into a derivative in order.
  items:
  - Compute average rates over smaller intervals
  - Watch where the averages head
  - Take the limit as the interval goes to zero
  reference_answer: Compute average rates over smaller intervals → Watch where the averages head → Take the limit as the interval goes to zero
  difficulty: 2
  stage: apply
---

## The derivative {#prediction}
<!-- locator: The derivative -->
<!-- concept: derivative -->
<!-- short -->

An AI says the derivative of position is acceleration. What units check would fail?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: derivative -->
<!-- short -->

The derivative is the instantaneous rate of change: the limit of average rates as the interval length goes to zero. It is also the slope of the tangent line.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: derivative -->
<!-- short -->

**An AI says the derivative of position is acceleration. Which claim fails a units check?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Derivative of position is velocity. Units of the derivative of position are meters per second.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Derivative of position is velocity, not acceleration.

**Check your result.** Average rates head toward 0.5. What is the derivative? 0.5. The limit is 0.5.

## The derivative {#read}
<!-- locator: Full text -->

**What does the average rate become as the interval shrinks to zero?** The derivative is the limit of the average rates.

The derivative is the instantaneous rate of change: the limit of average rates as the interval length goes to zero. It is also the slope of the tangent line.

1. Compute average rates over smaller intervals
2. Watch where the averages head
3. Take the limit as the interval goes to zero

**Average rates over shrinking intervals head toward 4. What is the derivative?** The limit of the averages is the derivative.

Derivative of position is velocity. Units of the derivative of position are meters per second.

**Position is in meters, time in seconds. What units does the derivative have?** Derivative of position is velocity (m/s).

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
