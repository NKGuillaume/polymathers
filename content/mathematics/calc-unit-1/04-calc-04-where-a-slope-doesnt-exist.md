---
slug: calc-04-where-a-slope-doesnt-exist
title: Where a slope doesn’t exist
objectives:
- Which single example shows there is no derivative at this point?
- What fails at a corner?
concepts:
- non-differentiable
exercises:
- key: trace
  concept: non-differentiable
  kind: check
  dimension: application
  format: order
  prompt: Build the check for a missing derivative in order.
  items:
  - Look at the left slope
  - Look at the right slope
  - Compare the two
  reference_answer: Look at the left slope → Look at the right slope → Compare the two
  difficulty: 2
- key: measure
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
- key: repair
  concept: non-differentiable
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Continuous but not differentiable at a corner.
  difficulty: 2
  format: fix
  lines:
  - A function can be continuous at a point
  - Every continuous function has a derivative
  - Left and right slopes must agree
  wrong: 1
  fix: A corner can be continuous but not differentiable
  decoys:
  - Continuity requires a derivative
  replies:
  - piece: Continuity requires a derivative
    note: "|x| is continuous everywhere but not differentiable at 0."
- key: decision
  concept: non-differentiable
  kind: check
  dimension: application
  prompt: The absolute value function |x| at x=0. What fails?
  reference_answer: Continuous but not differentiable at a corner.
  difficulty: 2
  format: blanks
  text: The left and right slopes {{disagree}}.
  decoys:
  - are both zero
  replies:
  - piece: are both zero
    note: The slopes are -1 and +1.
- key: new-case
  concept: non-differentiable
  kind: check
  dimension: application
  prompt: A graph has a vertical tangent at a point. Does the derivative exist there?
  reference_answer: A vertical tangent means the derivative is infinite or undefined.
  difficulty: 2
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes, it is zero
    note: Vertical tangent is not a finite slope.
- key: another-trace
  concept: non-differentiable
  kind: check
  dimension: application
  prompt: Which single example shows there is no derivative at this point?
  reference_answer: A corner has two different one-sided slopes.
  difficulty: 2
  format: choice
  options:
  - text: A sharp corner
    correct: true
  - text: A smooth curve
    note: Smooth curves have derivatives.
  case_of: trace
- key: another-measure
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
  case_of: measure
- key: another-repair
  concept: non-differentiable
  kind: check
  dimension: application
  prompt: The absolute value function |x| at x=0. What fails?
  reference_answer: Continuous but not differentiable at a corner.
  difficulty: 2
  format: choice
  options:
  - text: The left and right slopes disagree
    correct: true
  - text: The function is not continuous
    note: "|x| is continuous everywhere."
  case_of: repair
- key: another-decision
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
  case_of: decision
- key: another-new-case
  concept: non-differentiable
  kind: check
  dimension: application
  prompt: A function jumps at a point. Does the derivative exist there?
  reference_answer: A jump means not continuous, so not differentiable.
  difficulty: 2
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes
    note: Differentiability requires continuity.
  case_of: new-case
- key: count
  concept: non-differentiable
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Which graph has no derivative at x = 0?
  reference_answer: A corner has two different one-sided slopes.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{a sharp corner}}
- key: reason
  concept: non-differentiable
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: The absolute value function |x| at x=0. What fails?
  reference_answer: Continuous but not differentiable at a corner.
  difficulty: 3
  format: choice
  options:
  - text: The left and right slopes disagree
    correct: true
  - text: The function is not continuous
    note: "|x| is continuous everywhere."
- key: elsewhere
  concept: non-differentiable
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A function jumps at a point. Does the derivative exist there?
  reference_answer: A jump means not continuous, so not differentiable.
  difficulty: 3
  format: choice
  options:
  - text: No
    correct: true
  - text: Yes
    note: Differentiability requires continuity.
- key: first
  concept: non-differentiable
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which single example shows there is no derivative at this point?
  reference_answer: A corner has two different one-sided slopes.
  difficulty: 2
  format: choice
  options:
  - text: A sharp corner
    correct: true
  - text: A smooth curve
    note: Smooth curves have derivatives.
- key: sequence
  concept: non-differentiable
  kind: end_check
  dimension: application
  format: order
  prompt: Put the check for a missing derivative in order.
  items:
  - Look at the left slope
  - Look at the right slope
  - Compare the two
  reference_answer: Look at the left slope → Look at the right slope → Compare the two
  difficulty: 2
  stage: apply
---

## Where a slope doesn’t exist {#prediction}
<!-- locator: Where a slope doesn’t exist -->
<!-- concept: non-differentiable -->
<!-- short -->

An AI says every continuous function has a derivative. Which single counterexample sinks it?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: non-differentiable -->
<!-- short -->

A function fails to be differentiable where the left and right slopes disagree, where the graph has a vertical tangent, or where it is not continuous.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: non-differentiable -->
<!-- short -->

**An AI claims every continuous function has a derivative. Which counterexample sinks it?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A corner can be continuous but not differentiable. |x| is continuous everywhere but not differentiable at 0.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Continuity is not enough; the slopes from both sides must match.

**Check your result.** A function jumps at a point. Does the derivative exist there? No. A jump means not continuous, so not differentiable.

## Where a slope doesn’t exist {#read}
<!-- locator: Full text -->

**Which single example shows there is no derivative at this point?** A corner has two different one-sided slopes.

A function fails to be differentiable where the left and right slopes disagree, where the graph has a vertical tangent, or where it is not continuous.

1. Look at the left slope
2. Look at the right slope
3. Compare the two

**Which graph has no derivative at x = 0?** A corner has two different one-sided slopes.

A corner can be continuous but not differentiable. |x| is continuous everywhere but not differentiable at 0.

**The absolute value function |x| at x=0. What fails?** Continuous but not differentiable at a corner.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
