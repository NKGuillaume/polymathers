---
slug: calc-incident-1
title: 'Incident: The tuner jumps at a corner'
objectives:
- What do you see as you zoom in?
concepts:
- non-differentiable
exercises:
- key: case
  concept: non-differentiable
  kind: check
  dimension: application
  format: steps
  reference_answer: See the solved steps for the correct diagnosis.
  difficulty: 2
  prompt: The tuner asks for the slope at a sharp corner, and the setting jumps back and forth.
  code:
  - Function has a corner at the target
  - Left slope is -2, right slope is +3
  - Numerical method averages nearby slopes
  - Output oscillates
  solved:
  - The point is not differentiable
  - Left slope is -2, right slope is +3
  - Switch to a method that checks one-sided limits first
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The point is not differentiable
    wrong:
    - t: The computer is too slow
      note: Speed does not create a corner.
    reply: A corner has two different slopes.
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for disagreeing one-sided slopes.
    reply: Left slope is -2, right slope is +3
  - kind: choice
    ask: Choose an action and a check that could prove you wrong.
    right:
    - Switch to a method that checks one-sided limits first
    wrong:
    - t: Use a smaller step size only
      note: Smaller steps still see the corner.
    reply: Check the one-sided limits before taking a derivative.
- key: second-look
  concept: non-differentiable
  kind: check
  dimension: application
  format: numeric
  prompt: Left slope is -1 and right slope is 1. How many distinct one-sided slopes are there?
  answer: 2
  tolerance: 0
  reference_answer: Two different values mean no single derivative.
  difficulty: 2
  case_of: case
- key: evidence
  concept: non-differentiable
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Left slope is -1 and right slope is 1. How many distinct one-sided slopes are there?
  reference_answer: Two different values mean no single derivative.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: postmortem
  concept: non-differentiable
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Check the one-sided limits before taking a derivative.
  difficulty: 2
  format: choice
  options:
  - text: Switch to a method that checks one-sided limits first
    correct: true
  - text: Use a smaller step size only
    note: Smaller steps still see the corner.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: non-differentiable -->
<!-- short -->

What do you see as you zoom in?

Read the behavior, make a claim, identify evidence and test your fix.

<!-- task: case -->

### After the incident
Check the one-sided limits before taking a derivative. A corner has two different slopes.

## The tuner jumps at a corner {#read}
<!-- locator: Full text -->

The tuner asks for the slope at a sharp corner, and the setting jumps back and forth.

Check the one-sided limits before taking a derivative. A corner has two different slopes.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
