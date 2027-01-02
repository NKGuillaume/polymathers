---
slug: a-crowd
title: A crowd
objectives:
  - Count people who do two things once
concepts: [crowd-overlap]
exercises:
  - key: together
    concept: crowd-overlap
    kind: check
    dimension: application
    format: steps
    prompt: Of 100 people, 50 run and 20 swim. 10 do both.
    solved: ["Add the two groups.", "Take off whoever is in both."]
    parts:
      - kind: number
        ask: How many do at least one?
        right: 60
        slips: [{ t: 70, note: "That counts 10 people twice." }]
        reply: 50 and 20, less 10.
    reference_answer: 50 + 20 − 10 = 60.
    difficulty: 2
  - key: a1
    concept: crowd-overlap
    kind: end_check
    dimension: application
    format: numeric
    prompt: "40 run, 30 swim and 10 do both. How many do at least one?"
    answer: 60
    tolerance: 0
    reference_answer: 40 + 30 − 10 = 60.
    difficulty: 1
---

## A crowd {#crowd}
<!-- locator: Idea 1 -->
<!-- concept: crowd-overlap -->
<!-- short -->

Some people run, some swim, and some do both.

<!-- figure: 1 -->

<!-- task: together -->

## Counting once {#full}
<!-- locator: Full text -->

Whoever does both is in both groups, but is one person.
