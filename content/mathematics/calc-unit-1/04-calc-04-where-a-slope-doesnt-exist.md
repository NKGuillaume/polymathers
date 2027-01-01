---
slug: calc-04-where-a-slope-doesnt-exist
title: Where a slope doesn’t exist
objectives:
- Which single example shows there is no derivative at this point?
concepts:
- non-differentiable
exercises:
- key: corner
  concept: non-differentiable
  kind: check
  dimension: application
  format: choice
  prompt: Which graph has no derivative at x = 0?
  options:
  - text: A smooth curve through the origin
    note: Smooth curves have derivatives.
  - text: A sharp corner at the origin
    correct: true
  reference_answer: A corner has two different one-sided slopes.
  difficulty: 2
- key: cusp
  concept: non-differentiable
  kind: check
  dimension: application
  format: choice
  prompt: The absolute value function |x| at x=0. What fails?
  options:
  - text: The left and right slopes disagree
    correct: true
  - text: The function is not continuous
    note: |x| is continuous everywhere.
  reference_answer: Continuous but not differentiable at a corner.
  difficulty: 2
---

## Where a slope doesn’t exist {#prediction}
<!-- locator: Where a slope doesn’t exist -->
<!-- concept: non-differentiable -->
<!-- short -->

Which single example shows there is no derivative at this point?

<!-- figure: 1 -->

## The idea {#principle}
<!-- locator: The idea -->
<!-- concept: non-differentiable -->
<!-- short -->

A function fails to be differentiable where the left and right slopes disagree, where the graph has a vertical tangent, or where it is not continuous.

### A closer look
<!-- figure: 3 -->

<!-- task: corner -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: non-differentiable -->
<!-- short -->

**An AI claims every continuous function has a derivative. Which counterexample sinks it?**

<!-- task: cusp -->

### Take it with you
Continuity is not enough; the slopes from both sides must match.

## Where a slope doesn’t exist {#read}
<!-- locator: Full text -->

Which single example shows there is no derivative at this point? A sharp corner.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
