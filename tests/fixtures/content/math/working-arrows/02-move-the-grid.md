---
slug: move-the-grid
title: Move the grid
objectives:
  - Say where two landing spots send a point
concepts: [grid-machine]
exercises:
  - key: lands
    concept: grid-machine
    kind: check
    dimension: application
    format: steps
    prompt: The grid was moved by the columns [2, 0] and [1, 1].
    plane: { x: [-1, 6], y: [-1, 4], machine: { columns: [[2, 0], [1, 1]], shape: square } }
    solved: ["Take each column as often as the point says.", "Add them."]
    parts:
      - kind: number
        ask: How far across does [1, 1] land?
        right: 3
        slips: [{ t: 2, note: "The second column goes across too." }]
        reply: Two and one make three.
    reference_answer: "[2, 0] and [1, 1] add up to [3, 1]."
    difficulty: 2
  - key: a1
    concept: grid-machine
    kind: end_check
    dimension: application
    format: numeric
    prompt: "The columns are [2, 0] and [0, 1]. How far across does [3, 0] land?"
    answer: 6
    tolerance: 0
    reference_answer: Three times 2 is 6.
    difficulty: 1
---

## Move the grid {#grid}
<!-- locator: Idea 1 -->
<!-- concept: grid-machine -->
<!-- short -->

Two dots move the whole grid.

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: lands -->

## Two landing spots {#full}
<!-- locator: Full text -->

Every point follows the two landing spots.
