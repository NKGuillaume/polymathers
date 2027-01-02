---
slug: rows-and-luck
title: Rows and luck
objectives:
  - Move a mean and watch luck pile up
concepts: [number-rows]
exercises:
  - key: three-days
    concept: number-rows
    kind: check
    dimension: application
    format: steps
    prompt: A shop sells 2, 4 and 6 cups on three days.
    solved: ["Add them up.", "Divide by the number of days."]
    parts:
      - kind: number
        ask: The mean?
        right: 4
        slips: [{ t: 12, note: "That’s the total." }]
        reply: 12 cups over 3 days.
    reference_answer: 12 ÷ 3 = 4.
    difficulty: 2
  - key: a1
    concept: number-rows
    kind: end_check
    dimension: application
    format: numeric
    prompt: "The mean of 1, 3 and 8?"
    answer: 4
    tolerance: 0
    reference_answer: 12 ÷ 3 = 4.
    difficulty: 1
---

## Rows {#rows}
<!-- locator: Idea 1 -->
<!-- concept: number-rows -->
<!-- short -->

Move a day and watch the line.

<!-- figure: 1 -->

### Luck
Throw coins.

<!-- figure: 2 -->

<!-- task: three-days -->

## A mean {#full}
<!-- locator: Full text -->

Add everything up, then divide by how many there are.
