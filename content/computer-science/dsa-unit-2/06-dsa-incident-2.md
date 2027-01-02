---
slug: dsa-incident-2
title: 'Incident: One crowded bucket'
objectives:
- What can you remember so that you never look twice?
concepts:
- hash-tables
exercises:
- key: case
  concept: hash-tables
  kind: check
  dimension: application
  prompt: Looking up an order takes seconds.
  reference_answer: A bucket histogram tests the distribution directly.
  difficulty: 2
  format: steps
  code:
  - 'Slots available: 100'
  - IDs end in 00
  - 'Bucket 0: 900 keys, all others: 0'
  - Lookup scans up to 900 keys
  solved:
  - The index clusters keys
  - 'Bucket 0: 900 keys, all others: 0'
  - Mix the whole ID and replay. If the spread improves but probes stay high, inspect lookup logic.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The index clusters keys
    wrong:
    - t: The database is empty
      note: A bucket histogram tests the distribution directly.
    reply: A bucket histogram tests the distribution directly.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: 'Bucket 0: 900 keys, all others: 0'
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Mix the whole ID and replay. If the spread improves but probes stay high, inspect lookup logic.
    wrong:
    - t: Double capacity without changing the final-digit rule.
      note: A bucket histogram tests the distribution directly.
    reply: A bucket histogram tests the distribution directly.
- key: second-look
  concept: hash-tables
  kind: check
  dimension: application
  prompt: A chain has 18 entries. An absent key hashes there. How many comparisons in a full scan?
  reference_answer: Every candidate must be excluded.
  difficulty: 2
  format: numeric
  answer: 18
  tolerance: 0
  case_of: case
- key: evidence
  concept: hash-tables
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A chain has 18 entries. An absent key hashes there. How many comparisons in a full scan?
  reference_answer: Every candidate must be excluded.
  difficulty: 2
  format: numeric
  answer: 18
  tolerance: 0
- key: postmortem
  concept: hash-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: A bucket histogram tests the distribution directly.
  difficulty: 2
  format: choice
  options:
  - text: Mix the whole ID and replay. If the spread improves but probes stay high, inspect lookup logic.
    correct: true
  - text: Double capacity without changing the final-digit rule.
    note: A bucket histogram tests the distribution directly.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: hash-tables -->
<!-- short -->

What can you remember so that you never look twice?

What could slow a lookup even with empty buckets available? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
A bucket histogram tests the distribution directly. Mix the whole ID and replay. If the spread improves but probes stay high, inspect lookup logic.

## One crowded bucket {#read}
<!-- locator: Full text -->

Order lookup crawls because every order landed in the same slot.

A bucket histogram tests the distribution directly. Mix the whole ID and replay. If the spread improves but probes stay high, inspect lookup logic.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
