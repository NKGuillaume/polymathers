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
    prompt: What is a sequence?
    rubric:
      - { criterion: Ordered, weight: 0.5, description: Mentions order }
      - { criterion: Numbers, weight: 0.5, description: Mentions a list of numbers }
    reference_answer: An ordered list of numbers.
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

A sequence is a list of numbers in a fixed order. Read more in [the original](https://example.org/open-algebra), not [here](javascript:alert(1)). <b>raw</b>

## Adding terms {#adding}
<!-- locator: Ch 1 §1.2 -->

A long sum, written out term by term:

$$
S = a_1 + a_2 + a_3 + a_4 + a_5 + a_6 + a_7 + a_8 + a_9 + a_{10} + a_{11} + a_{12} + a_{13} + a_{14} + a_{15} + a_{16}
$$

Each term adds to the running total.
