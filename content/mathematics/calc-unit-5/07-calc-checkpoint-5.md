---
slug: calc-checkpoint-5
title: 'Checkpoint: A cooling cup of coffee'
objectives:
- Does this growth have a ceiling?
concepts:
- continuous-growth
- number-e
- exp-log-derivatives
- log-plots
- compound-interest
exercises:
- key: field-01
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Temperature difference is 40, k = -0.1. Instantaneous rate of cooling?
  answer: -4
  tolerance: 0
  reference_answer: -0.1 * 40 = -4.
  difficulty: 2
- key: field-02
  concept: number-e
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of e^(kx) at x=0?
  answer: k
  tolerance: 0
  reference_answer: k.
  difficulty: 2
- key: field-03
  concept: exp-log-derivatives
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of ln(T) at T=5?
  answer: 0.2
  tolerance: 0
  reference_answer: 1/T at 5 is 0.2.
  difficulty: 2
- key: field-04
  concept: log-plots
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Temperature excess is e^(-0.1 t). Slope of ln(excess) versus t?
  answer: -0.1
  tolerance: 0
  reference_answer: Slope is -0.1.
  difficulty: 2
- key: field-05
  concept: compound-interest
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which formula is the continuous limit of compounding?
  options:
  - text: P e^(rt)
    correct: true
  - text: P (1 + r)
    note: That is annual compounding.
  reference_answer: Continuous limit is P e^(rt).
  difficulty: 2
- key: field-06
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Does pure exponential cooling have a ceiling?
  options:
  - text: Yes, the room temperature
    correct: true
  - text: No ceiling
    note: Excess approaches zero, so temperature approaches room temperature.
  reference_answer: The excess approaches zero, so there is a ceiling at room temperature.
  difficulty: 2
- key: field-07
  concept: log-plots
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A straight line on a log plot of the excess means what?
  options:
  - text: Constant relative cooling rate
    correct: true
  - text: The coffee is already cold
    note: Straight means constant k.
  reference_answer: Straight log plot means constant relative rate.
  difficulty: 2
- key: field-08
  concept: number-e
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which base has derivative equal to itself?
  options:
  - text: e
    correct: true
  - text: 10
    note: Only e has that property.
  reference_answer: Only e.
  difficulty: 2
- key: field-09
  concept: exp-log-derivatives
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Derivative of e^(-0.1 t) at t=0?
  answer: -0.1
  tolerance: 0
  reference_answer: -0.1.
  difficulty: 2
- key: field-10
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Excess doubles the cooling rate if k stays the same. Rate was -2. New rate?
  answer: -4
  tolerance: 0
  reference_answer: Rate doubles when excess doubles.
  difficulty: 2
---

## A cooling cup of coffee {#brief}
<!-- locator: A cooling cup of coffee -->

<!-- short -->

**A cooling cup of coffee**

Take ten new decisions in this setting. Work out quantities on paper, and ask which assumption would change each answer. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

Does this growth have a ceiling?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
