---
slug: calc-20-estimating-an-area-with-strips
title: Estimating an area with strips
objectives:
- How do you estimate an integral with rectangles?
- Which height do you pick for each strip?
concepts:
- riemann-sums
exercises:
- key: trace
  concept: riemann-sums
  kind: check
  dimension: application
  format: order
  prompt: Build a strip estimate in order.
  items:
  - Split the interval into equal widths
  - Pick a height on each strip
  - Multiply height by width and add
  reference_answer: Split the interval into equal widths → Pick a height on each strip → Multiply height by width and add
  difficulty: 2
- key: measure
  concept: riemann-sums
  kind: check
  dimension: application
  format: numeric
  prompt: Two strips of width 1, heights 2 and 4. Estimate?
  answer: 6
  tolerance: 0
  reference_answer: 2*1 + 4*1 = 6.
  difficulty: 2
- key: repair
  concept: riemann-sums
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: Left, right, or midpoint heights give different estimates.
  difficulty: 2
  format: fix
  lines:
  - Split into strips of equal width
  - Any height on a strip gives the exact integral
  - Multiply height by width and sum
  wrong: 2
  fix: Different height choices give different estimates
  decoys:
  - Width does not matter
  replies:
  - piece: Width does not matter
    note: Width multiplies the height.
- key: decision
  concept: riemann-sums
  kind: check
  dimension: application
  prompt: Which height choice is often more accurate?
  reference_answer: The midpoint of each strip.
  difficulty: 2
  format: blanks
  text: The {{midpoint}} of each strip.
  decoys:
  - a random height
  replies:
  - piece: a random height
    note: Midpoint usually reduces error.
- key: new-case
  concept: riemann-sums
  kind: check
  dimension: application
  prompt: Three strips of width 2, heights 1, 3, 2. Estimate?
  reference_answer: 1*2 + 3*2 + 2*2 = 12.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: another-trace
  concept: riemann-sums
  kind: check
  dimension: application
  prompt: How do you estimate an integral with rectangles?
  reference_answer: Sum height times width over the strips.
  difficulty: 2
  format: choice
  options:
  - text: Sum height times width over the strips
    correct: true
  - text: Add only the heights
    note: Width is required.
  case_of: trace
- key: another-measure
  concept: riemann-sums
  kind: check
  dimension: application
  format: numeric
  prompt: One strip of width 5, height 3. Estimate?
  answer: 15
  tolerance: 0
  reference_answer: 3 * 5 = 15.
  difficulty: 2
  case_of: measure
- key: another-repair
  concept: riemann-sums
  kind: check
  dimension: application
  prompt: Which height choice is often more accurate?
  reference_answer: The midpoint of each strip.
  difficulty: 2
  format: choice
  options:
  - text: The midpoint of each strip
    correct: true
  - text: A random height
    note: Midpoint usually reduces error.
  case_of: repair
- key: another-decision
  concept: riemann-sums
  kind: check
  dimension: application
  format: numeric
  prompt: Two strips of width 1, heights 2 and 4. Estimate?
  answer: 6
  tolerance: 0
  reference_answer: 2*1 + 4*1 = 6.
  difficulty: 2
  case_of: decision
- key: another-new-case
  concept: riemann-sums
  kind: check
  dimension: application
  prompt: Four strips of width 0.5, each height 2. Estimate?
  reference_answer: 2 * 0.5 * 4 = 4.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: new-case
- key: count
  concept: riemann-sums
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Two strips of width 1, heights 2 and 4. Estimate?
  reference_answer: 2*1 + 4*1 = 6.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{6}}
- key: reason
  concept: riemann-sums
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which height choice is often more accurate?
  reference_answer: The midpoint of each strip.
  difficulty: 3
  format: choice
  options:
  - text: The midpoint of each strip
    correct: true
  - text: A random height
    note: Midpoint usually reduces error.
- key: elsewhere
  concept: riemann-sums
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Four strips of width 0.5, each height 2. Estimate?
  reference_answer: 2 * 0.5 * 4 = 4.
  difficulty: 3
  format: numeric
  answer: 4
  tolerance: 0
- key: first
  concept: riemann-sums
  kind: end_check
  stage: apply
  dimension: application
  prompt: How do you estimate an integral with rectangles?
  reference_answer: Sum height times width over the strips.
  difficulty: 2
  format: choice
  options:
  - text: Sum height times width over the strips
    correct: true
  - text: Add only the heights
    note: Width is required.
- key: sequence
  concept: riemann-sums
  kind: end_check
  dimension: application
  format: order
  prompt: Put a strip estimate in order.
  items:
  - Split the interval into equal widths
  - Pick a height on each strip
  - Multiply height by width and add
  reference_answer: Split the interval into equal widths → Pick a height on each strip → Multiply height by width and add
  difficulty: 2
  stage: apply
---

## Estimating an area with strips {#prediction}
<!-- locator: Estimating an area with strips -->
<!-- concept: riemann-sums -->
<!-- short -->

An AI uses one wide strip and says the estimate is exact. What would a second strip change?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: riemann-sums -->
<!-- short -->

Split the interval into strips, pick a height on each, multiply by the width, and add. Different height choices (left, right, midpoint) give different estimates.

### A closer look
<!-- task: trace -->

### Follow the changes
<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: riemann-sums -->
<!-- short -->

**An AI says any height on a strip gives the exact integral. Which part has the least support?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Different height choices give different estimates. Width multiplies the height.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Sum height times width over the strips.

**Check your result.** Four strips of width 0.5, each height 2. Estimate? 4. 2 * 0.5 * 4 = 4.

## Estimating an area with strips {#read}
<!-- locator: Full text -->

**How do you estimate an integral with rectangles?** Sum height times width over the strips.

Split the interval into strips, pick a height on each, multiply by the width, and add. Different height choices (left, right, midpoint) give different estimates.

1. Split the interval into equal widths
2. Pick a height on each strip
3. Multiply height by width and add

**Two strips of width 1, heights 2 and 4. Estimate?** 2*1 + 4*1 = 6.

Different height choices give different estimates. Width multiplies the height.

**Which height choice is often more accurate?** The midpoint of each strip.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?

- [Active Calculus](https://activecalculus.org/), Boelkins et al.
