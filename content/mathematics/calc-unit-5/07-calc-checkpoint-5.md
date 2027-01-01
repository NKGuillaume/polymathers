---
slug: calc-checkpoint-5
title: 'Checkpoint: A cup of coffee going cold'
objectives:
- When is the cooling rate proportional to the excess temperature?
- What would show a growth or cooling rule has stopped fitting?
concepts:
- number-e
- natural-logs
- log-loss
- differential-equations
- growth-limits
exercises:
- key: field-01
  concept: number-e
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Identify the unique number base for which differentiating the exponential leaves the function unchanged.
  options:
  - text: The base e
    correct: true
  - text: The base 10
    note: The derivative of 10^x carries an extra ln(10).
  reference_answer: Only e has that property.
  difficulty: 2
- key: field-02
  concept: natural-logs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Excess temperature follows e to the minus 0.1 t. Slope of the natural log of the excess against time?
  answer: -0.1
  tolerance: 0
  reference_answer: The log of e to the minus 0.1 t is minus 0.1 t, so the slope is minus 0.1.
  difficulty: 2
- key: field-03
  concept: log-loss
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A model was 99 percent sure the coffee would still be hot, and it was cold. Another was 55 percent sure. Which miss should log loss punish more?
  options:
  - text: The 99 percent miss
    correct: true
  - text: The 55 percent miss
    note: Near a coin flip the log penalty stays small.
  reference_answer: Confidence on the wrong answer is the expensive miss.
  difficulty: 2
- key: field-04
  concept: differential-equations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The excess over the room is forty degrees and the constant in the cooling rule is minus one tenth. Compute the instantaneous rate.
  answer: -4
  tolerance: 0
  reference_answer: Rate equals constant times excess, so minus 0.1 times 40 is minus 4.
  difficulty: 2
- key: field-05
  concept: growth-limits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A cooling model says the coffee will reach absolute zero. Which assumption has failed?
  options:
  - text: The model has no floor at room temperature
    correct: true
  - text: The cup is too small
    note: Size does not remove the room-temperature floor.
  reference_answer: Cooling approaches room temperature, not absolute zero.
  difficulty: 2
---

## The cup {#prediction}
<!-- locator: The cup -->
<!-- concept: differential-equations -->
<!-- short -->

The coffee is cooling. What would show that a constant cooling rate is the wrong rule?

## Read {#read}
<!-- locator: Read -->
<!-- concept: differential-equations -->

Cooling toward a room and unlimited growth are different rules. The checkpoint asks you to tell them apart.
