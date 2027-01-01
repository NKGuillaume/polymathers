---
slug: dsa-10-resizing-a-hash-table
title: Resizing a hash table
objectives:
- A table doubles its bucket count. Can every key safely keep its old slot?
- Can doubling alone fix a function that always returns zero?
concepts:
- dsa-hash-resize
exercises:
- key: trace
  concept: dsa-hash-resize
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Put 13 in slot 1 of 4
  - Double to eight buckets
  - Recompute 13 modulo 8 as 5
  reference_answer: Put 13 in slot 1 of 4 → Double to eight buckets → Recompute 13 modulo 8 as 5
  difficulty: 2
- key: measure
  concept: dsa-hash-resize
  kind: check
  dimension: application
  format: numeric
  prompt: A table grows above 75 percent occupancy. How many entries first trigger growth at capacity 12?
  answer: 10
  tolerance: 0
  reference_answer: Nine is exactly the threshold.
  difficulty: 2
- key: repair
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Searches use the new divisor immediately.
  difficulty: 2
  format: fix
  lines:
  - Load factor divides entries by buckets
  - Copy the old buckets to the same indices without checking
  - Recompute positions using the new capacity or searches may miss entries that still exist
  wrong: 1
  fix: Reinsert each key using the new slot rule
  decoys:
  - Change the lookup divisor but leave the records in place
  replies:
  - piece: Change the lookup divisor but leave the records in place
    note: Searches use the new divisor immediately.
- key: decision
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: Can doubling alone fix a function that always returns zero?
  reference_answer: Every key still starts at zero.
  difficulty: 2
  format: blanks
  text: My decision is {{No}}.
  decoys:
  - 'Yes'
  replies:
  - piece: 'Yes'
    note: Every key still starts at zero.
- key: new-case
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: A catalog holds 24 titles in 32 buckets. Double the buckets. What is the new load percentage?
  reference_answer: Divide 24 by 64 and multiply by 100.
  difficulty: 2
  format: numeric
  answer: 37.5
  tolerance: 0
- key: another-trace
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: A table doubles its bucket count. Can every key safely keep its old slot?
  reference_answer: The remainder can change with the divisor.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: The remainder can change with the divisor.
  - text: 'No'
    correct: true
  case_of: trace
- key: another-measure
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: ID 29 used slot 1 modulo 4. What slot after doubling the divisor?
  reference_answer: Twenty-nine leaves five after division by eight.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: Can doubling alone fix a function that always returns zero?
  reference_answer: Every key still starts at zero.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: Every key still starts at zero.
  - text: 'No'
    correct: true
  case_of: repair
- key: another-decision
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: A table grows above 75 percent occupancy. How many entries first trigger growth at capacity 12?
  reference_answer: Nine is exactly the threshold.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: dsa-hash-resize
  kind: check
  dimension: application
  prompt: A table grows when load would exceed 0.75. It has 16 buckets and 9 keys. How many more distinct
    insertions fit without growing?
  reference_answer: Twelve is the last permitted count.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: dsa-hash-resize
  kind: end_check
  stage: recall
  dimension: recall
  prompt: ID 29 used slot 1 modulo 4. What slot after doubling the divisor?
  reference_answer: Twenty-nine leaves five after division by eight.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{5}}
- key: reason
  concept: dsa-hash-resize
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Can doubling alone fix a function that always returns zero?
  reference_answer: Every key still starts at zero.
  difficulty: 3
  format: choice
  options:
  - text: 'Yes'
    note: Every key still starts at zero.
  - text: 'No'
    correct: true
- key: elsewhere
  concept: dsa-hash-resize
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A table grows when load would exceed 0.75. It has 16 buckets and 9 keys. How many more distinct
    insertions fit without growing?
  reference_answer: Twelve is the last permitted count.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: dsa-hash-resize
  kind: end_check
  stage: apply
  dimension: application
  prompt: A table doubles its bucket count. Can every key safely keep its old slot?
  reference_answer: The remainder can change with the divisor.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    note: The remainder can change with the divisor.
  - text: 'No'
    correct: true
- key: sequence
  concept: dsa-hash-resize
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Put 13 in slot 1 of 4
  - Double to eight buckets
  - Recompute 13 modulo 8 as 5
  reference_answer: Put 13 in slot 1 of 4 → Double to eight buckets → Recompute 13 modulo 8 as 5
  difficulty: 2
  stage: apply
---

## Resizing a hash table {#prediction}
<!-- locator: Resizing a hash table -->
<!-- concept: dsa-hash-resize -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: dsa-hash-resize -->
<!-- short -->

Load factor divides entries by buckets. Crossing a chosen threshold can trigger growth. Recompute positions using the new capacity or searches may miss entries that still exist.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: dsa-hash-resize -->
<!-- short -->

**A table doubles its bucket count. Can every key safely keep its old slot?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Reinsert each key using the new slot rule. Searches use the new divisor immediately.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Every key still starts at zero.

**Check your result.** A catalog holds 24 titles in 32 buckets. Double the buckets. What is the new load percentage? 37.5. Divide 24 by 64 and multiply by 100.

## Resizing a hash table {#read}
<!-- locator: Full text -->

**A table doubles its bucket count. Can every key safely keep its old slot?** The remainder can change with the divisor.

Load factor divides entries by buckets. Crossing a chosen threshold can trigger growth. Recompute positions using the new capacity or searches may miss entries that still exist.

1. Put 13 in slot 1 of 4
2. Double to eight buckets
3. Recompute 13 modulo 8 as 5

**A table grows above 75 percent occupancy. How many entries first trigger growth at capacity 12?** Nine is exactly the threshold.

Reinsert each key using the new slot rule. Searches use the new divisor immediately.

**Can doubling alone fix a function that always returns zero?** Every key still starts at zero.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
