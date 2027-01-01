---
slug: dsa-checkpoint-1
title: 'Checkpoint: A supermarket checkout'
objectives:
- What must you know about the orders first?
concepts:
- dsa-problem-contract
- dsa-counting-work
- dsa-growth-rates
- contiguous-arrays
- dsa-array-doubling
- linked-lists
- stacks
exercises:
- key: field-01
  concept: dsa-problem-contract
  kind: end_check
  stage: apply
  dimension: application
  prompt: What detail settles whether two shoppers may share a discount?
  reference_answer: The rule determines which totals are legal.
  difficulty: 2
  format: choice
  options:
  - text: Whether coupons can be combined
    correct: true
  - text: The cashier’s name
    note: The rule determines which totals are legal.
- key: field-02
  concept: dsa-counting-work
  kind: end_check
  stage: apply
  dimension: application
  prompt: A till starts with four checks and adds two per purchase. Count checks on 12 purchases.
  reference_answer: Four plus 24.
  difficulty: 2
  format: numeric
  answer: 28
  tolerance: 0
- key: field-03
  concept: dsa-growth-rates
  kind: end_check
  stage: apply
  dimension: application
  prompt: Receipt validation tests all ordered item pairs. If basket size quadruples, what factor multiplies
    tests?
  reference_answer: Four squared is sixteen.
  difficulty: 2
  format: numeric
  answer: 16
  tolerance: 0
- key: field-04
  concept: contiguous-arrays
  kind: end_check
  stage: apply
  dimension: application
  prompt: The price block starts at byte 40 with 2 bytes per slot. Address of zero-based slot 6?
  reference_answer: Add twelve bytes.
  difficulty: 2
  format: numeric
  answer: 52
  tolerance: 0
- key: field-05
  concept: dsa-array-doubling
  kind: end_check
  stage: apply
  dimension: application
  prompt: The till doubles storage from 16 slots when item 17 arrives. How many slots remain free?
  reference_answer: Subtract 17 from 32.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
- key: field-06
  concept: linked-lists
  kind: end_check
  stage: apply
  dimension: application
  prompt: In the line Fay, Jo, Sam, insert Kit after Fay. Who must Kit point to?
  reference_answer: Jo was the previous successor.
  difficulty: 2
  format: choice
  options:
  - text: Fay
    note: Jo was the previous successor.
  - text: Jo
    correct: true
- key: field-07
  concept: stacks
  kind: end_check
  stage: apply
  dimension: application
  prompt: Customers take tickets 5, 9 and 8 in that order and are served in arrival order. Who follows 5?
  reference_answer: Nine arrived before eight.
  difficulty: 2
  format: choice
  options:
  - text: '8'
    note: Nine arrived before eight.
  - text: '9'
    correct: true
- key: field-08
  concept: stacks
  kind: end_check
  stage: apply
  dimension: application
  prompt: A cashier cancels the most recent scan first. Which structure models cancellation?
  reference_answer: Undo reverses entry order.
  difficulty: 2
  format: choice
  options:
  - text: Queue
    note: Undo reverses entry order.
  - text: Stack
    correct: true
- key: field-09
  concept: contiguous-arrays
  kind: end_check
  stage: apply
  dimension: application
  prompt: A shelf has 11 compact labels, numbered 0 through 10. Remove label 8 and close the gap. How many
    shift?
  reference_answer: Only positions nine and ten follow it.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: field-10
  concept: dsa-growth-rates
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which grows more slowly on enormous baskets?
  reference_answer: The first cost is linear and the second quadratic.
  difficulty: 2
  format: choice
  options:
  - text: Four full passes
    correct: true
  - text: Every item checked against all others
    note: The first cost is linear and the second quadratic.
---

## A supermarket checkout {#brief}
<!-- locator: A supermarket checkout -->

<!-- short -->

**A supermarket checkout**

Run a supermarket checkout through a sudden queue. Track one shopper, one scan and one change in line length separately.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What must you know about the orders first?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
