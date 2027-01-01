---
slug: calc-incident-4
title: 'Incident: The dashboard total is twice the bill'
objectives:
- How wrong could this total be?
concepts:
- integrals
- integral-error
exercises:
- key: case
  concept: integral-error
  kind: check
  dimension: application
  format: steps
  reference_answer: See the solved steps for the correct diagnosis.
  difficulty: 2
  prompt: The dashboard adds up the training’s power use, and its total is twice the real electric bill.
  code:
  - Dashboard sums power every minute
  - Strips use the peak power of each minute
  - Real bill is half the dashboard total
  - No missing data
  solved:
  - The height choice overestimates every strip
  - Real bill is half the dashboard total
  - Switch to midpoint or average power per minute and recheck
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The height choice overestimates every strip
    wrong:
    - t: The meter is broken
      note: Consistent overestimate points to the strip method.
    reply: Using the peak height on every strip doubles the total.
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 3
    miss: Look for a systematic overestimate.
    reply: Real bill is half the dashboard total
  - kind: choice
    ask: Choose an action and a check that could prove you wrong.
    right:
    - Switch to midpoint or average power per minute and recheck
    wrong:
    - t: Double the real bill to match the dashboard
      note: Fix the estimate, not the bill.
    reply: Midpoint or average heights remove the systematic overestimate.
- key: second-look
  concept: integral-error
  kind: check
  dimension: application
  format: numeric
  prompt: Peak is twice the average on every strip. How many times too large is the total? 
  answer: 2
  tolerance: 0
  reference_answer: Using peak instead of average doubles the estimate.
  difficulty: 2
  case_of: case
- key: evidence
  concept: integral-error
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Peak is twice the average on every strip. How many times too large is the total?
  reference_answer: Using peak instead of average doubles the estimate.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: postmortem
  concept: integral-error
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Midpoint or average heights remove the systematic overestimate.
  difficulty: 2
  format: choice
  options:
  - text: Switch to midpoint or average power per minute and recheck
    correct: true
  - text: Double the real bill to match the dashboard
    note: Fix the estimate, not the bill.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: integral-error -->
<!-- short -->

How wrong could this total be?

Read the behavior, make a claim, identify evidence and test your fix.

<!-- task: case -->

### After the incident
Midpoint or average heights remove the systematic overestimate. Using the peak height on every strip doubles the total.

## The dashboard total is twice the bill {#read}
<!-- locator: Full text -->

The dashboard adds up the training’s power use, and its total is twice the real electric bill.

Midpoint or average heights remove the systematic overestimate. Using the peak height on every strip doubles the total.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
