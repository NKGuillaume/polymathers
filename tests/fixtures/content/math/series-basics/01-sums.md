---
slug: sums
title: Sums
objectives:
  - Write a finite sum in sigma notation
concepts: [sequence, series]
exercises:
  - key: c1
    concept: sequence
    kind: check
    dimension: recall
    format: blanks
    prompt: Say what a sequence is.
    text: "A sequence is a {{list}} of numbers in a fixed {{order}}."
    decoys: [sum]
    reference_answer: An ordered list of numbers.
    difficulty: 1
  - key: c2
    concept: sequence
    kind: check
    dimension: application
    format: fix
    prompt: This list should count up by two. Find the mistake.
    lines: ["First: 2", "Second: 5", "Third: 6"]
    wrong: 1
    fix: "Second: 4"
    decoys: ["Second: 3"]
    reference_answer: 2 plus 2 is 4.
    difficulty: 1
  - key: c3
    concept: series
    kind: check
    dimension: application
    format: order
    prompt: Add 1, 2, 3 and 4 in pairs. Put the steps in order.
    items: ["Add 1 and 2 to get 3", "Add 3 and 4 to get 7", "Add both to get 10"]
    before: [["Add 1 and 2 to get 3", "Add both to get 10"], ["Add 3 and 4 to get 7", "Add both to get 10"]]
    reference_answer: The running total grows one term at a time.
    difficulty: 1
  - key: c4
    concept: series
    kind: check
    dimension: application
    format: sort
    prompt: Sequence or series?
    groups: { Sequence: ["4, 5, 6"], Series: ["4 + 5 + 6", "7 + 8"] }
    reference_answer: A series adds the terms.
    difficulty: 1
  - key: e1
    concept: series
    kind: end_check
    dimension: comprehension
    prompt: Explain what a series is.
    rubric:
      - { criterion: Sum, weight: 1, description: Says it is a sum of terms }
    reference_answer: The sum of the terms of a sequence.
    difficulty: 2
  - key: e2
    concept: series
    kind: end_check
    dimension: application
    prompt: Sum the first four terms of 1, 2, 3, 4, 5.
    rubric:
      - { criterion: Result, weight: 0.7, description: Gets 10 }
      - { criterion: Method, weight: 0.3, description: Shows the addition }
    reference_answer: 1 + 2 + 3 + 4 = 10.
    difficulty: 2
  - key: q1
    concept: series
    kind: end_check
    dimension: recall
    format: choice
    prompt: Which of these is a series?
    options:
      - { text: "1 + 2 + 3", correct: true }
      - { text: "1, 2, 3", note: "That is a sequence. A series adds the terms." }
    reference_answer: A series is a sum.
    difficulty: 1
  - key: n1
    concept: series
    kind: end_check
    dimension: application
    format: numeric
    prompt: What is 2 + 4 + 6?
    answer: 12
    tolerance: 0
    reference_answer: 2 + 4 + 6 = 12.
    difficulty: 1
---

## What is a sequence {#sequence}
<!-- locator: Ch 1 §1.1 -->
<!-- concept: sequence -->

A sequence is a list of numbers in a fixed order. Read more in [the original](https://example.org/open-algebra), not [here](javascript:alert(1)). <b>raw</b>

## Adding terms {#adding}
<!-- locator: Ch 1 §1.2 -->
<!-- concept: series -->

A long sum, written out term by term:

$$
S = a_1 + a_2 + a_3 + a_4 + a_5 + a_6 + a_7 + a_8 + a_9 + a_{10} + a_{11} + a_{12} + a_{13} + a_{14} + a_{15} + a_{16}
$$

Each term adds to the running total.
