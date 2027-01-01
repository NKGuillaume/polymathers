---
slug: dsa-checkpoint-2
title: 'Checkpoint: A library desk'
objectives:
- What can you remember so that you never look twice?
concepts:
- hash-tables
- hash-collisions
- dsa-hash-resize
- dsa-inward-pointers
- dsa-rolling-window
exercises:
- key: field-01
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: A patron supplies an exact barcode. Which index avoids walking every shelf?
  reference_answer: The dictionary uses the requested key.
  difficulty: 2
  format: choice
  options:
  - text: A pile sorted by author
    note: The dictionary uses the requested key.
  - text: A barcode dictionary
    correct: true
- key: field-02
  concept: hash-collisions
  kind: end_check
  stage: apply
  dimension: application
  prompt: Book IDs 21 and 31 both land in slot 1. What distinguishes their loans?
  reference_answer: The index is only a starting point.
  difficulty: 2
  format: choice
  options:
  - text: Trust the shared slot
    note: The index is only a starting point.
  - text: Compare the complete barcode
    correct: true
- key: field-03
  concept: dsa-hash-resize
  kind: end_check
  stage: apply
  dimension: application
  prompt: The desk expands above half occupancy. For 40 buckets what entry count triggers expansion?
  reference_answer: Exactly twenty still fits.
  difficulty: 2
  format: numeric
  answer: 21
  tolerance: 0
- key: field-04
  concept: dsa-inward-pointers
  kind: end_check
  stage: apply
  dimension: application
  prompt: Books weigh 2, 4, 7 and 11. The two outer books exceed a 9 kg target. Which weight can never be
    part of an exact pair?
  reference_answer: Even two plus eleven is too heavy.
  difficulty: 2
  format: choice
  options:
  - text: '2'
    note: Even two plus eleven is too heavy.
  - text: '11'
    correct: true
- key: field-05
  concept: dsa-rolling-window
  kind: end_check
  stage: apply
  dimension: application
  prompt: Daily loans read 3, 9, 5, 7. Largest sum over three adjacent days?
  reference_answer: Compare seventeen with twenty-one.
  difficulty: 2
  format: numeric
  answer: 21
  tolerance: 0
- key: field-06
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: Reader 6 renews the same book twice. How many current entries should a map keyed by the loan ID
    hold for it?
  reference_answer: Renewing updates the existing value.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: field-07
  concept: hash-collisions
  kind: end_check
  stage: apply
  dimension: application
  prompt: Five consecutive occupied slots precede a free one. How many probes include that free slot?
  reference_answer: Five misses and one empty slot.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: field-08
  concept: dsa-hash-resize
  kind: end_check
  stage: apply
  dimension: application
  prompt: A catalog of 60 titles uses 80 buckets. After doubling, what percent is its load factor?
  reference_answer: Sixty divided by 160 times 100.
  difficulty: 2
  format: numeric
  answer: 37.5
  tolerance: 0
- key: field-09
  concept: dsa-inward-pointers
  kind: end_check
  stage: apply
  dimension: application
  prompt: Sorted due days [1, 5, 7, 8] need a pair totaling 13. What is the smaller day?
  reference_answer: Five and eight work.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-10
  concept: dsa-rolling-window
  kind: end_check
  stage: apply
  dimension: application
  prompt: A seven-day counter advances from Monday to Tuesday. Which record leaves?
  reference_answer: The left boundary advances one day.
  difficulty: 2
  format: choice
  options:
  - text: The newest Sunday
    note: The left boundary advances one day.
  - text: The first Monday
    correct: true
---

## A library desk {#brief}
<!-- locator: A library desk -->

<!-- short -->

**A library desk**

Follow books through a library desk. Keep the book identifier separate from the slot where a record happens to sit.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What can you remember so that you never look twice?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
