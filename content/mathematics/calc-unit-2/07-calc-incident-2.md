---
slug: calc-incident-2
title: 'Incident: The tuner stops at a flat spot'
objectives:
- Is this flat spot really the bottom?
concepts:
- minimums
- second-derivative-test
exercises:
- key: case
  concept: minimums
  kind: check
  dimension: application
  format: steps
  reference_answer: See the solved steps for the correct diagnosis.
  difficulty: 2
  prompt: The tuner stops at a flat spot that isn’t the best setting.
  code:
  - Derivative is zero at the found point
  - Second derivative is zero there
  - Nearby values are lower
  - Tuner reports this as the minimum
  solved:
  - The critical point is not a minimum
  - Nearby values are lower
  - Check the sign change or sample nearby points before stopping
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The critical point is not a minimum
    wrong:
    - t: The derivative is wrong
      note: The derivative is zero; the issue is classification.
    reply: A critical point is not automatically a minimum.
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 3
    miss: Look for values lower than the critical point.
    reply: Nearby values are lower
  - kind: choice
    ask: Choose an action and a check that could prove you wrong.
    right:
    - Check the sign change or sample nearby points before stopping
    wrong:
    - t: Accept the zero derivative as proof
      note: Zero derivative only finds candidates.
    reply: Sample nearby points to confirm it is the bottom.
- key: second-look
  concept: minimums
  kind: check
  dimension: application
  format: numeric
  prompt: Critical point at x=1. f(1)=5, f(0.9)=4.8, f(1.1)=4.7. Is 1 a minimum?
  answer: 0
  tolerance: 0
  reference_answer: Nearby values are lower, so no.
  difficulty: 2
  case_of: case
- key: evidence
  concept: minimums
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Critical point at x=1. f(1)=5, f(0.9)=4.8, f(1.1)=4.7. Is 1 a minimum?
  reference_answer: Nearby values are lower, so no.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: postmortem
  concept: minimums
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Sample nearby points to confirm it is the bottom.
  difficulty: 2
  format: choice
  options:
  - text: Check the sign change or sample nearby points before stopping
    correct: true
  - text: Accept the zero derivative as proof
    note: Zero derivative only finds candidates.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: minimums -->
<!-- short -->

Is this flat spot really the bottom?

Read the behavior, make a claim, identify evidence and test your fix.

<!-- task: case -->

### After the incident
Sample nearby points to confirm it is the bottom. A critical point is not automatically a minimum.

## The tuner stops at a flat spot {#read}
<!-- locator: Full text -->

The tuner stops at a flat spot that isn’t the best setting.

Sample nearby points to confirm it is the bottom. A critical point is not automatically a minimum.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
