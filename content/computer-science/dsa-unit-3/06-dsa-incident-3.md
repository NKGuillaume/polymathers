---
slug: dsa-incident-3
title: 'Incident: Finish line slowdown'
objectives:
- What smaller copy of this problem could you solve?
concepts:
- dsa-recursive-progress
exercises:
- key: case
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: Sorting slowed down when orders began arriving sorted.
  reference_answer: An extreme pivot on either end can make the same long chain.
  difficulty: 2
  format: steps
  code:
  - Input already ordered
  - 'Pivot rank: 1 at every split'
  - 'Scans: 999, 998, 997'
  - Output order correct
  solved:
  - Each partition loses only one key
  - 'Pivot rank: 1 at every split'
  - Compare random pivots on identical input. If splits balance but work stays quadratic, inspect partition
    costs.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Each partition loses only one key
    wrong:
    - t: Sorted data must take one pass
      note: An extreme pivot on either end can make the same long chain.
    reply: An extreme pivot on either end can make the same long chain.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 2
    miss: Find a measurement that separates the two explanations.
    reply: 'Pivot rank: 1 at every split'
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Compare random pivots on identical input. If splits balance but work stays quadratic, inspect partition
      costs.
    wrong:
    - t: Reverse the list and keep picking its first key.
      note: An extreme pivot on either end can make the same long chain.
    reply: An extreme pivot on either end can make the same long chain.
- key: second-look
  concept: dsa-recursive-progress
  kind: check
  dimension: application
  prompt: First-pivot sorting compares each of 8 sorted keys to all remaining keys once. Total?
  reference_answer: Sum seven through one.
  difficulty: 2
  format: numeric
  answer: 28
  tolerance: 0
  case_of: case
- key: evidence
  concept: dsa-recursive-progress
  kind: end_check
  stage: recall
  dimension: recall
  prompt: First-pivot sorting compares each of 8 sorted keys to all remaining keys once. Total?
  reference_answer: Sum seven through one.
  difficulty: 2
  format: numeric
  answer: 28
  tolerance: 0
- key: postmortem
  concept: dsa-recursive-progress
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: An extreme pivot on either end can make the same long chain.
  difficulty: 2
  format: choice
  options:
  - text: Compare random pivots on identical input. If splits balance but work stays quadratic, inspect partition
      costs.
    correct: true
  - text: Reverse the list and keep picking its first key.
    note: An extreme pivot on either end can make the same long chain.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: dsa-recursive-progress -->
<!-- short -->

What smaller copy of this problem could you solve?

Which input changed while the sorting code stayed the same? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
An extreme pivot on either end can make the same long chain. Compare random pivots on identical input. If splits balance but work stays quadratic, inspect partition costs.

## Finish line slowdown {#read}
<!-- locator: Full text -->

Sorting got slower after the orders started arriving already sorted.

An extreme pivot on either end can make the same long chain. Compare random pivots on identical input. If splits balance but work stays quadratic, inspect partition costs.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
