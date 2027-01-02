---
slug: calc-18-integrals
title: Integrals
objectives:
- What does an integral accumulate?
- Which total does the area under the curve give?
concepts:
- integrals
exercises:
- key: trace
  concept: integrals
  kind: check
  dimension: application
  format: order
  prompt: Build the integral idea in order.
  items:
  - Slice the interval into thin pieces
  - Multiply height by width on each piece
  - Add the pieces to get the total
  reference_answer: Slice the interval into thin pieces → Multiply height by width on each piece → Add the pieces to get the total
  difficulty: 2
- key: measure
  concept: integrals
  kind: check
  dimension: application
  format: numeric
  prompt: Constant height 3 over width 4. What is the integral?
  answer: 12
  tolerance: 0
  reference_answer: 3 * 4 = 12.
  difficulty: 2
- key: repair
  concept: integrals
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: An integral accumulates the product of height and width.
  difficulty: 2
  format: fix
  lines:
  - Area under the curve is the integral
  - Integral is just the final height
  - Add the thin rectangles
  wrong: 1
  fix: Integral accumulates height times width
  decoys:
  - Ignore the width
  replies:
  - piece: Ignore the width
    note: Width is required for the area.
- key: decision
  concept: integrals
  kind: check
  dimension: application
  prompt: Which total does the area under a rate curve give?
  reference_answer: The total change in the quantity.
  difficulty: 2
  format: blanks
  text: The {{total change}} in the quantity.
  decoys:
  - the average rate
  replies:
  - piece: the average rate
    note: Area gives the total, not the average.
- key: new-case
  concept: integrals
  kind: check
  dimension: application
  prompt: Height 5 over width 2. Integral?
  reference_answer: 5 * 2 = 10.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
- key: another-trace
  concept: integrals
  kind: check
  dimension: application
  prompt: What does an integral accumulate?
  reference_answer: The product of height and width over the interval.
  difficulty: 2
  format: choice
  options:
  - text: Height times width over the interval
    correct: true
  - text: Only the final height
    note: Width is required.
  case_of: trace
- key: another-measure
  concept: integrals
  kind: check
  dimension: application
  format: numeric
  prompt: Constant height 1 over width 7. Integral?
  answer: 7
  tolerance: 0
  reference_answer: 1 * 7 = 7.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: integrals
  kind: check
  dimension: application
  prompt: Which total does the area under a rate curve give?
  reference_answer: The total change in the quantity.
  difficulty: 2
  format: choice
  options:
  - text: The total change in the quantity
    correct: true
  - text: The average rate
    note: Area gives the total, not the average.
  case_of: repair
- key: another-decision
  concept: integrals
  kind: check
  dimension: application
  format: numeric
  prompt: Constant height 3 over width 4. What is the integral?
  answer: 12
  tolerance: 0
  reference_answer: 3 * 4 = 12.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: integrals
  kind: check
  dimension: application
  prompt: "Two rectangles: height 2 width 1, height 4 width 1. Total integral?"
  reference_answer: 2 + 4 = 6.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
  case_of: new-case
- key: count
  concept: integrals
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Constant height 3 over width 4. What is the integral?
  reference_answer: 3 * 4 = 12.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{12}}
- key: reason
  concept: integrals
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which total does the area under a rate curve give?
  reference_answer: The total change in the quantity.
  difficulty: 3
  format: choice
  options:
  - text: The total change in the quantity
    correct: true
  - text: The average rate
    note: Area gives the total, not the average.
- key: elsewhere
  concept: integrals
  kind: end_check
  stage: transfer
  dimension: application
  prompt: "Two rectangles: height 2 width 1, height 4 width 1. Total integral?"
  reference_answer: 2 + 4 = 6.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
- key: first
  concept: integrals
  kind: end_check
  stage: apply
  dimension: application
  prompt: What does an integral accumulate?
  reference_answer: The product of height and width over the interval.
  difficulty: 2
  format: choice
  options:
  - text: Height times width over the interval
    correct: true
  - text: Only the final height
    note: Width is required.
- key: sequence
  concept: integrals
  kind: end_check
  dimension: application
  format: order
  prompt: Put the integral idea in order.
  items:
  - Slice the interval into thin pieces
  - Multiply height by width on each piece
  - Add the pieces to get the total
  reference_answer: Slice the interval into thin pieces → Multiply height by width on each piece → Add the pieces to get the total
  difficulty: 2
  stage: apply
---

## Integrals {#prediction}
<!-- locator: Integrals -->
<!-- concept: integrals -->
<!-- short -->

An AI adds the heights and calls it the area. What did it forget to multiply by?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: integrals -->
<!-- short -->

An integral accumulates the product of height and width over an interval. The area under a rate curve is the total change in the quantity.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: integrals -->
<!-- short -->

**An AI says the integral is just the final height. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Integral accumulates height times width. Width is required for the area.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Add the thin rectangles of height times width.

**Check your result.** Two rectangles: height 2 width 1, height 4 width 1. Total integral? 6. 2 + 4 = 6.

## Integrals {#read}
<!-- locator: Full text -->

**What does an integral accumulate?** The product of height and width over the interval.

An integral accumulates the product of height and width over an interval. The area under a rate curve is the total change in the quantity.

1. Slice the interval into thin pieces
2. Multiply height by width on each piece
3. Add the pieces to get the total

**Constant height 3 over width 4. What is the integral?** 3 * 4 = 12.

Integral accumulates height times width. Width is required for the area.

**Which total does the area under a rate curve give?** The total change in the quantity.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
