---
slug: hcw-checkpoint-3
title: 'Checkpoint: A photo app'
objectives:
- Can you use the unit without the lesson name?
concepts:
- hcw-hierarchy
- hcw-caches
- hcw-locality
- hcw-cores
exercises:
- key: field-01
  concept: hcw-hierarchy
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A sharpen pass needs the current pixel this instant. Which store is the right home?"
  options:
  - text: "A register"
    correct: true
  - text: "Disk"
    note: "Closer is faster and smaller."
  reference_answer: "A register"
  difficulty: 2
- key: field-02
  concept: hcw-caches
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The same preview is painted, then painted once more. What kind of read is the second?"
  options:
  - text: "A hit"
    correct: true
  - text: "A miss"
    note: "Recent data is close."
  reference_answer: "A hit"
  difficulty: 2
- key: field-03
  concept: hcw-locality
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A effect samples a pixel, skips 99, and samples again. What happens to the cache?"
  options:
  - text: "Misses"
    correct: true
  - text: "Hits"
    note: "The next pixel was not fetched."
  reference_answer: "Misses"
  difficulty: 2
- key: field-04
  concept: hcw-cores
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two photos are filtered at once, with no shared data. Do two cores help?"
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "Separate work scales."
  reference_answer: "Yes"
  difficulty: 2
---

## A photo app {#brief}
<!-- locator: A photo app -->
<!-- concept: hcw-hierarchy -->
<!-- short -->

**A photo app**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
