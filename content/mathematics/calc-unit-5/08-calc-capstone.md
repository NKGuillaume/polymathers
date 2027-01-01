---
slug: calc-capstone
title: 'Capstone: A prediction that ignores the ceiling'
objectives:
- Does this growth have a ceiling?
concepts:
- continuous-growth
- log-plots
- compound-interest
exercises:
- key: field-01
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The metric is near a known maximum. A pure exponential predicts doubling. What does that rule out?
  options:
  - text: That the pure exponential is still valid near the ceiling
    correct: true
  - text: That growth ever happened
    note: Early growth can be exponential; the ceiling matters near the limit.
  reference_answer: A pure exponential has no ceiling, so it cannot stay valid near a known maximum.
  difficulty: 3
- key: field-02
  concept: log-plots
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The log plot of the metric is starting to bend down. What does that suggest?
  options:
  - text: The relative growth rate is slowing
    correct: true
  - text: The relative growth rate is still constant
    note: A bend means k is changing.
  reference_answer: A downward bend on the log plot means the relative rate is slowing.
  difficulty: 3
- key: field-03
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Metric is 90% of ceiling. Pure exponential predicts 1.5x next period. Is the prediction above the ceiling? (1 = yes)
  answer: 1
  tolerance: 0
  reference_answer: 1.5 * 90% = 135% > 100%.
  difficulty: 2
- key: field-04
  concept: compound-interest
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which model adds a ceiling?
  options:
  - text: Logistic or carrying-capacity model
    correct: true
  - text: Pure exponential
    note: Pure exponential has no ceiling.
  reference_answer: A logistic model includes a carrying capacity.
  difficulty: 2
- key: field-05
  concept: log-plots
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Slope of the log plot was 0.3 and is now 0.1. Is the relative growth still constant? (0 = no)
  answer: 0
  tolerance: 0
  reference_answer: Changing slope means changing k.
  difficulty: 2
- key: field-06
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: What would prove the pure exponential is no longer safe?
  options:
  - text: A prediction that exceeds the known ceiling
    correct: true
  - text: Early data that fitted well
    note: Early fit does not protect near the ceiling.
  reference_answer: A prediction above the ceiling rules out the pure exponential.
  difficulty: 3
- key: field-07
  concept: log-plots
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A straight log plot through the whole range means what?
  options:
  - text: Constant relative growth with no visible ceiling yet
    correct: true
  - text: The ceiling has already been reached
    note: Straight means constant k; a ceiling would bend it.
  reference_answer: Straight log plot means constant relative growth so far.
  difficulty: 2
- key: field-08
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Ceiling is 1000. Current is 950. Pure exponential predicts 1100 next week. How far above the ceiling is the prediction?
  answer: 100
  tolerance: 0
  reference_answer: 1100 - 1000 = 100.
  difficulty: 2
- key: field-09
  concept: compound-interest
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which limit does more frequent compounding approach?
  options:
  - text: P e^(rt)
    correct: true
  - text: P / r
    note: Continuous limit is P e^(rt).
  reference_answer: Continuous compounding limit is P e^(rt).
  difficulty: 2
- key: field-10
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Does this growth have a ceiling?
  options:
  - text: Check whether a known maximum exists and whether the model respects it
    correct: true
  - text: Pure exponential never has a ceiling, so ignore any maximum
    note: Real systems often have ceilings; the model must reflect them.
  reference_answer: Ask whether a ceiling exists and whether the model includes it.
  difficulty: 3
---

## A prediction that ignores the ceiling {#brief}
<!-- locator: A prediction that ignores the ceiling -->

<!-- short -->

**A prediction that ignores the ceiling**

Take ten new decisions in this setting. Work out quantities on paper, and ask which assumption would change each answer. No method is named for you.

## Before you start {#read}
<!-- locator: Full text -->

Does this growth have a ceiling?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
