---
slug: calc-21-how-far-off-an-estimate-is
title: How far off an estimate is
objectives:
- How wrong could this total be?
- Which bound limits the strip error?
concepts:
- integral-error
exercises:
- key: trace
  concept: integral-error
  kind: check
  dimension: application
  format: order
  prompt: Build the error bound steps in order.
  items:
  - Note the maximum slope or curvature on the interval
  - Note the strip width
  - Multiply to get an error bound
  reference_answer: Note the maximum slope or curvature on the interval → Note the strip width → Multiply to get an error bound
  difficulty: 2
- key: measure
  concept: integral-error
  kind: check
  dimension: application
  format: numeric
  prompt: Max slope 4, strip width 0.5, one strip. Rough error bound?
  answer: 2
  tolerance: 0
  reference_answer: 4 * 0.5 = 2.
  difficulty: 2
- key: repair
  concept: integral-error
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Thinner strips shrink the error.
  difficulty: 2
  format: fix
  lines:
  - Error depends on the strip width
  - Wider strips always give exact answers
  - Halve the width to cut the error
  wrong: 1
  fix: Thinner strips shrink the error
  decoys:
  - Width does not affect error
  replies:
  - piece: Width does not affect error
    note: Wider strips increase the possible error.
- key: decision
  concept: integral-error
  kind: check
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: At most the error bound from the strip width and the function’s variation.
  difficulty: 2
  format: blanks
  text: At most the {{error bound}}.
  decoys:
  - zero always
  replies:
  - piece: zero always
    note: Strips are estimates.
- key: new-case
  concept: integral-error
  kind: check
  dimension: application
  prompt: Max slope 2, width 1. Error bound for one strip?
  reference_answer: 2 * 1 = 2.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: integral-error
  kind: check
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: Bounded by the strip width times the maximum variation.
  difficulty: 2
  format: choice
  options:
  - text: Bounded by width times maximum variation
    correct: true
  - text: Always exact
    note: Strips are estimates.
  case_of: trace
- key: another-measure
  concept: integral-error
  kind: check
  dimension: application
  format: numeric
  prompt: Max slope 6, width 0.25. Error bound for one strip?
  answer: 1.5
  tolerance: 0
  reference_answer: 6 * 0.25 = 1.5.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: integral-error
  kind: check
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: At most the error bound from the strip width and the function’s variation.
  difficulty: 2
  format: choice
  options:
  - text: At most the error bound
    correct: true
  - text: Always zero
    note: Strips are estimates.
  case_of: repair
- key: another-decision
  concept: integral-error
  kind: check
  dimension: application
  format: numeric
  prompt: Max slope 4, strip width 0.5, one strip. Rough error bound?
  answer: 2
  tolerance: 0
  reference_answer: 4 * 0.5 = 2.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: integral-error
  kind: check
  dimension: application
  prompt: Halve the strip width. What happens to the error bound?
  reference_answer: It is cut in half.
  difficulty: 2
  format: choice
  options:
  - text: It is cut in half
    correct: true
  - text: It doubles
    note: Thinner strips shrink the error.
  case_of: new-case
- key: count
  concept: integral-error
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Max slope 4, strip width 0.5, one strip. Rough error bound?
  reference_answer: 4 * 0.5 = 2.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: integral-error
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: At most the error bound from the strip width and the function’s variation.
  difficulty: 3
  format: choice
  options:
  - text: At most the error bound
    correct: true
  - text: Always zero
    note: Strips are estimates.
- key: elsewhere
  concept: integral-error
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Halve the strip width. What happens to the error bound?
  reference_answer: It is cut in half.
  difficulty: 3
  format: choice
  options:
  - text: It is cut in half
    correct: true
  - text: It doubles
    note: Thinner strips shrink the error.
- key: first
  concept: integral-error
  kind: end_check
  stage: apply
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: Bounded by the strip width times the maximum variation.
  difficulty: 2
  format: choice
  options:
  - text: Bounded by width times maximum variation
    correct: true
  - text: Always exact
    note: Strips are estimates.
- key: sequence
  concept: integral-error
  kind: end_check
  dimension: application
  format: order
  prompt: Put the error bound steps in order.
  items:
  - Note the maximum slope or curvature on the interval
  - Note the strip width
  - Multiply to get an error bound
  reference_answer: Note the maximum slope or curvature on the interval → Note the strip width → Multiply to get an error bound
  difficulty: 2
  stage: apply
---

## How far off an estimate is {#prediction}
<!-- locator: How far off an estimate is -->
<!-- concept: integral-error -->
<!-- short -->

An AI reports a total with no range. What slope bound would make the total untrustworthy?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: integral-error -->
<!-- short -->

The error of a strip estimate is bounded by the strip width times the maximum variation of the function. Thinner strips shrink the error.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: integral-error -->
<!-- short -->

**An AI says the strip total is exact. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Thinner strips shrink the error. Wider strips increase the possible error.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Give the estimate and how wrong it could be.

**Check your result.** Halve the strip width. What happens to the error bound? It is cut in half. Thinner strips shrink the error.

## How far off an estimate is {#read}
<!-- locator: Full text -->

**How wrong could this total be?** Bounded by the strip width times the maximum variation.

The error of a strip estimate is bounded by the strip width times the maximum variation of the function. Thinner strips shrink the error.

1. Note the maximum slope or curvature on the interval
2. Note the strip width
3. Multiply to get an error bound

**Max slope 4, strip width 0.5, one strip. Rough error bound?** 4 * 0.5 = 2.

Thinner strips shrink the error. Wider strips increase the possible error.

**How wrong could this total be?** At most the error bound from the strip width and the function’s variation.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
