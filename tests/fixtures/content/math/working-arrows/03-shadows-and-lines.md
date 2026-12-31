---
slug: shadows-and-lines
title: Shadows and lines
objectives:
  - Find the spot on a line that is closest
concepts: [arrow-shadow]
exercises:
  - key: closest
    concept: arrow-shadow
    kind: check
    dimension: application
    format: steps
    prompt: The line runs through [1, 1].
    plane: { x: [-1, 6], y: [-1, 6], arrows: [{ at: [1, 1], tone: quiet }] }
    solved: ["Multiply place by place and add.", "Divide by the line with itself."]
    parts:
      - kind: number
        ask: How far across is the spot closest to [5, 1]?
        right: 3
        slips: [{ t: 5, note: "That is the arrow, not the line." }]
        reply: Six halves make three.
    reference_answer: The spot is [3, 3].
    difficulty: 2
  - key: a1
    concept: arrow-shadow
    kind: end_check
    dimension: application
    format: numeric
    prompt: "The line runs through [1, 0]. How far across is the spot closest to [4, 7]?"
    answer: 4
    tolerance: 0
    reference_answer: Straight down to [4, 0].
    difficulty: 1
---

## Shadows and lines {#shadow}
<!-- locator: Idea 1 -->
<!-- concept: arrow-shadow -->
<!-- short -->

An arrow drops a shadow on a line.

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: closest -->

## The closest spot {#full}
<!-- locator: Full text -->

What is left over meets the line at a right angle.
