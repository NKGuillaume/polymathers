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

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
