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
  - Find the largest slope on the strip
  - Multiply by the width to get the most the height can change
  - Multiply by the width again and halve it
  reference_answer: Find the largest slope on the strip → Multiply by the width to get the most the height can change → Multiply by the width again and halve it
  difficulty: 2
- key: measure
  concept: integral-error
  kind: check
  dimension: application
  format: numeric
  prompt: Max slope 4, strip width 0.5, height taken at the left edge. Error bound for one strip?
  answer: 0.5
  tolerance: 0
  reference_answer: 4 * 0.5 = 2 is the most the height can change. Half of 2 * 0.5 is 0.5.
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
  reference_answer: For each strip, at most half the largest slope times the width squared.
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
  prompt: Max slope 2, width 1, height taken at the left edge. Error bound for one strip?
  reference_answer: 2 * 1 = 2 is the most the height can change. Half of 2 * 1 is 1.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: another-trace
  concept: integral-error
  kind: check
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: For each strip, at most half the largest slope times the width squared.
  difficulty: 2
  format: choice
  options:
  - text: At most half of slope times width squared
    correct: true
  - text: Always exact
    note: Strips are estimates.
  case_of: trace
- key: another-measure
  concept: integral-error
  kind: check
  dimension: application
  format: numeric
  prompt: Max slope 8, width 0.25, height taken at the left edge. Error bound for one strip?
  answer: 0.25
  tolerance: 0
  reference_answer: 8 * 0.25 = 2 is the most the height can change. Half of 2 * 0.25 is 0.25.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: integral-error
  kind: check
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: For each strip, at most half the largest slope times the width squared.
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
  prompt: Max slope 4, strip width 0.5, height taken at the left edge. Error bound for one strip?
  answer: 0.5
  tolerance: 0
  reference_answer: 4 * 0.5 = 2 is the most the height can change. Half of 2 * 0.5 is 0.5.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: integral-error
  kind: check
  dimension: application
  prompt: Halve the strip width. What happens to the error bound for one strip?
  reference_answer: It becomes a quarter, because the width is squared. There are twice as many strips, so the bound for the whole total is cut in half.
  difficulty: 2
  format: choice
  options:
  - text: It becomes a quarter
    correct: true
  - text: It doubles
    note: Thinner strips shrink the error.
  case_of: new-case
- key: count
  concept: integral-error
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Max slope 4, strip width 0.5, height taken at the left edge. Error bound for one strip?
  reference_answer: 4 * 0.5 = 2 is the most the height can change. Half of 2 * 0.5 is 0.5.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{0.5}}
- key: reason
  concept: integral-error
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: For each strip, at most half the largest slope times the width squared.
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
  prompt: Halve the strip width. What happens to the error bound for one strip?
  reference_answer: It becomes a quarter, because the width is squared. There are twice as many strips, so the bound for the whole total is cut in half.
  difficulty: 3
  format: choice
  options:
  - text: It becomes a quarter
    correct: true
  - text: It doubles
    note: Thinner strips shrink the error.
- key: first
  concept: integral-error
  kind: end_check
  stage: apply
  dimension: application
  prompt: How wrong could this total be?
  reference_answer: For each strip, at most half the largest slope times the width squared.
  difficulty: 2
  format: choice
  options:
  - text: At most half of slope times width squared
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
  - Find the largest slope on the strip
  - Multiply by the width to get the most the height can change
  - Multiply by the width again and halve it
  reference_answer: Find the largest slope on the strip → Multiply by the width to get the most the height can change → Multiply by the width again and halve it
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

The height is taken at the left edge of each strip, so the curve can drift away from it. Over one strip it drifts by at most the largest slope times the width. The missed area fits inside a triangle that wide and that tall, so its error is at most half the largest slope times the width squared. Thinner strips shrink the error.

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

**Check your result.** Halve the strip width. What happens to the error bound? For one strip it becomes a quarter. There are twice as many strips, so the bound for the whole total is cut in half.

## How far off an estimate is {#read}
<!-- locator: Full text -->

**How wrong could this total be?** Add up the error bounds of all the strips.

The height is taken at the left edge of each strip, so the curve can drift away from it. Over one strip it drifts by at most the largest slope times the width. The missed area fits inside a triangle that wide and that tall, so its error is at most half the largest slope times the width squared. Thinner strips shrink the error.

1. Find the largest slope on the strip
2. Multiply by the width to get the most the height can change
3. Multiply by the width again and halve it

**Max slope 4, strip width 0.5, height taken at the left edge. Error bound for one strip?** The height can change by at most 4 * 0.5 = 2. Half of 2 * 0.5 is 0.5.

Thinner strips shrink the error. Wider strips increase the possible error.

**How wrong is one strip, at most?** Half the largest slope times the width squared.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
