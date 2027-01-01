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
  prompt: Speed goes from 30 to 42 km/h in 4 seconds. Average acceleration?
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
---

## A car’s speedometer {#brief}
<!-- locator: A car’s speedometer -->

<!-- short -->

**A car’s speedometer**

Take decisions in this setting. Work out quantities on paper. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

What do you see as you zoom in?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
