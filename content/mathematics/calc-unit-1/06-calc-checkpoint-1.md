---
slug: calc-checkpoint-1
title: 'Checkpoint: A car’s speedometer'
objectives:
- What do you see as you zoom in?
concepts:
- limits
- average-rate
- derivative
- non-differentiable
exercises:
- key: field-01
  concept: limits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The speedometer needle sticks for a moment then jumps. Which reading rules out a smooth change?
  options:
  - text: The needle moves continuously
    note: Continuous motion can still have a corner.
  - text: The left and right slopes of the position graph disagree
    correct: true
  reference_answer: Disagreeing one-sided slopes mean no derivative.
  difficulty: 2
- key: field-02
  concept: average-rate
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A car accelerates from 30 km/h to 42 km/h over 4 seconds. What is the mean rate of speed change?
  answer: 3
  tolerance: 0
  reference_answer: 12 km/h over 4 s is 3.
  difficulty: 2
- key: field-03
  concept: derivative
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: What does the derivative of the position graph give you?
  options:
  - text: Instantaneous speed
    correct: true
  - text: Average speed over the whole trip
    note: Derivative is instantaneous, not average.
  reference_answer: Derivative of position is instantaneous velocity.
  difficulty: 2
- key: field-04
  concept: non-differentiable
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which situation has no instantaneous acceleration at that moment?
  options:
  - text: Smooth braking curve
    note: Smooth curves are differentiable.
  - text: Sudden hard brake that creates a corner in the speed graph
    correct: true
  reference_answer: A corner in the speed graph means acceleration is undefined there.
  difficulty: 2
- key: field-05
  concept: limits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: As the time interval shrinks, average speed approaches 55. What is the instantaneous speed?
  answer: 55
  tolerance: 0
  reference_answer: The limit of the averages is the derivative.
  difficulty: 2
- key: field-06
  concept: average-rate
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An object travels 100 meters in 20 seconds. Compute the mean velocity.
  answer: 5
  tolerance: 0
  reference_answer: 100 over 20 is 5.
  difficulty: 2
- key: field-07
  concept: derivative
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Successive average rates approach 8 as the interval shrinks. Identify the instantaneous rate.
  options:
  - text: "8"
    correct: true
  - text: The average of the averages
    note: The limit is the derivative.
  reference_answer: The limit of the averages is the derivative.
  difficulty: 2
- key: field-08
  concept: non-differentiable
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: At a point where the graph forms a sharp corner, is a single tangent slope defined?
  options:
  - text: No
    correct: true
  - text: Yes, it is zero
    note: A corner has two different slopes.
  reference_answer: A corner has two different one-sided slopes.
  difficulty: 2
- key: field-09
  concept: limits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: As h approaches 0, (1 + h)^2 - 1 over h approaches what?
  answer: 2
  tolerance: 0
  reference_answer: Expand and cancel; the limit is 2.
  difficulty: 2
- key: field-10
  concept: average-rate
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A report claims average speed of 60 without specifying the duration. Which quantity is omitted?
  options:
  - text: The total distance or the time interval
    correct: true
  - text: The color of the car
    note: Color does not affect the rate.
  reference_answer: Average speed needs distance and time.
  difficulty: 2
---

## A car’s speedometer {#brief}
<!-- locator: A car’s speedometer -->

<!-- short -->

**A car’s speedometer**

Take ten new decisions in this setting. Work out quantities on paper, and ask which assumption would change each answer. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

What do you see as you zoom in?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
