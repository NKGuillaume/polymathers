---
slug: where-lines-cross
title: Where lines cross
objectives:
  - Find the spot that fits two equations
concepts: [lines-that-cross]
exercises:
  - key: crossing
    concept: lines-that-cross
    kind: check
    dimension: application
    format: steps
    prompt: Two lines cross.
    plane: { x: [-1, 5], y: [-1, 5], lines: [{ x: 1, y: 1, is: 4, t: sum }, { x: 1, y: -1, is: 2, t: gap }] }
    solved: ["Add the two equations.", "Halve what is left."]
    parts:
      - kind: number
        ask: How far across do they cross?
        right: 3
        slips: [{ t: 1, note: "That is how far up." }]
        reply: Three and one make four.
    reference_answer: They cross at [3, 1].
    difficulty: 2
  - key: a1
    concept: lines-that-cross
    kind: end_check
    dimension: application
    format: numeric
    prompt: "x + y = 7 and x = 2. What is y?"
    answer: 5
    tolerance: 0
    reference_answer: Take the 2 away.
    difficulty: 1
---

## Where lines cross {#crossing}
<!-- locator: Idea 1 -->
<!-- concept: lines-that-cross -->
<!-- short -->

An equation with two unknown numbers is a line.

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: crossing -->

## One spot for two equations {#full}
<!-- locator: Full text -->

The crossing is the only spot on both lines.
