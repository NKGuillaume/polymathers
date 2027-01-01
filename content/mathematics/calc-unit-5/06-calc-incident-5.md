---
slug: calc-incident-5
title: 'Incident: The model says the metric will double next week'
objectives:
- Does this growth have a ceiling?
concepts:
- continuous-growth
- log-plots
exercises:
- key: case
  concept: continuous-growth
  kind: check
  dimension: application
  format: steps
  reference_answer: See the solved steps for the correct diagnosis.
  difficulty: 2
  prompt: The model says the metric will double next week. The metric is already near its ceiling.
  code:
  - Pure exponential fit
  - Metric is 95% of known maximum
  - Model predicts 190% next week
  - No saturation term in the model
  solved:
  - The pure exponential ignores the ceiling
  - Model predicts 190% next week
  - Add a carrying capacity or switch to a logistic model and recheck
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The pure exponential ignores the ceiling
    wrong:
    - t: The data is wrong
      note: The ceiling is known and already near.
    reply: Pure exponential growth has no ceiling, so it overshoots near a limit.
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 3
    miss: Look for a prediction above the known maximum.
    reply: Model predicts 190% next week
  - kind: choice
    ask: Choose an action and a check that could prove you wrong.
    right:
    - Add a carrying capacity or switch to a logistic model and recheck
    wrong:
    - t: Keep the pure exponential and ignore the ceiling
      note: A ceiling must appear in the model near the limit.
    reply: A logistic or carrying-capacity term keeps the prediction under the ceiling.
- key: second-look
  concept: continuous-growth
  kind: check
  dimension: application
  format: numeric
  prompt: Metric is 95% of ceiling. Pure exponential predicts doubling. Is the prediction above the ceiling? (1 = yes)
  answer: 1
  tolerance: 0
  reference_answer: 190% exceeds 100%.
  difficulty: 2
  case_of: case
- key: evidence
  concept: continuous-growth
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Metric is 95% of ceiling. Pure exponential predicts doubling. Is the prediction above the ceiling? (1 = yes)
  reference_answer: 190% exceeds 100%.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: postmortem
  concept: continuous-growth
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: A logistic or carrying-capacity term keeps the prediction under the ceiling.
  difficulty: 2
  format: choice
  options:
  - text: Add a carrying capacity or switch to a logistic model and recheck
    correct: true
  - text: Keep the pure exponential and ignore the ceiling
    note: A ceiling must appear in the model near the limit.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: continuous-growth -->
<!-- short -->

Does this growth have a ceiling?

Read the behavior, make a claim, identify evidence and test your fix.

<!-- task: case -->

### After the incident
A logistic or carrying-capacity term keeps the prediction under the ceiling. Pure exponential growth has no ceiling, so it overshoots near a limit.

## The model says the metric will double next week {#read}
<!-- locator: Full text -->

The model says the metric will double next week. The metric is already near its ceiling.

A logistic or carrying-capacity term keeps the prediction under the ceiling. Pure exponential growth has no ceiling, so it overshoots near a limit.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
