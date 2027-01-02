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
- hcw-speed-up
- hcw-batch
- hcw-line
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
- key: field-05
  concept: hcw-speed-up
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An album opens in 8 seconds, and three quarters of that go into unpacking JPEGs. A new chip does that
    part three times as fast. How long until the album is open?
  reference_answer: Three quarters of 8 is 6, and 6 ÷ 3 = 2. The other 2 seconds stay.
  difficulty: 2
  answer: 4
  tolerance: 0
  unit: s
- key: field-06
  concept: hcw-batch
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Uploading costs 50 ms per connection plus 2 ms per thumbnail. How many ms do 100 thumbnails take in groups
    of 25?
  reference_answer: 4 connections × 50 = 200, and 100 × 2 = 200.
  difficulty: 2
  answer: 400
  tolerance: 0
  unit: ms
- key: field-07
  concept: hcw-line
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The app darkens only the red value of 1,600 pixels. A pixel takes 4 bytes, and memory comes in pieces
    of 64 bytes. How many pieces have to be fetched?
  reference_answer: 1,600 × 4 = 6,400 bytes, and 6,400 ÷ 64 = 100. Every piece holds some red.
  difficulty: 2
  answer: 100
  tolerance: 0
  unit: pieces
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
