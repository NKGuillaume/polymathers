---
slug: systems-checkpoint-3
title: 'Checkpoint: A sports scores app'
objectives:
- Which step does most of the waiting?
concepts:
- caching
- cache-invalidation
- systems-eviction
- cache-update-strategies
exercises:
- key: field-01
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  prompt: A live scoreboard serves 18 of 20 reads from memory. Hit percentage?
  reference_answer: Divide 18 by 20.
  difficulty: 2
  format: numeric
  answer: 90
  tolerance: 0
- key: field-02
  concept: cache-invalidation
  kind: end_check
  stage: apply
  dimension: application
  prompt: A score refreshes at match second 75 and is valid for eight seconds. Expiry second?
  reference_answer: Add eight seconds.
  difficulty: 2
  format: numeric
  answer: 83
  tolerance: 0
- key: field-03
  concept: systems-eviction
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two slots hold Tigers then Lions. Tigers is read again before Bears arrives. If the score untouched
    longest goes first, which team loses its slot?
  reference_answer: Tigers has the newest access.
  difficulty: 2
  format: choice
  options:
  - text: Lions
    correct: true
  - text: Tigers
    note: Tigers has the newest access.
- key: field-04
  concept: cache-update-strategies
  kind: end_check
  stage: apply
  dimension: application
  prompt: A goal is confirmed before any durable save. What test exposes the risk?
  reference_answer: Memory can hide the missing durable record.
  difficulty: 2
  format: choice
  options:
  - text: Read the running process
    note: Memory can hide the missing durable record.
  - text: Restart before the pending flush
    correct: true
- key: field-05
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  prompt: Nine scoreboard reads take 2 ms each and one takes 42 ms. Average ms?
  reference_answer: Sixty milliseconds across ten reads.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: field-06
  concept: cache-invalidation
  kind: end_check
  stage: apply
  dimension: application
  prompt: A goal occurs two seconds into a five-second lifetime. Without invalidation how many seconds can
    the previous score remain valid?
  reference_answer: Five minus two.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-07
  concept: systems-eviction
  kind: end_check
  stage: apply
  dimension: application
  prompt: Three display slots start empty. Reading a result makes it the newest, and a full display drops
    the one untouched longest. For A B C A D B, how many reads find their result already present?
  reference_answer: A hits, then D displaces B.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: field-08
  concept: cache-update-strategies
  kind: end_check
  stage: apply
  dimension: application
  prompt: Confirming the score waits for 4 ms of local work then 26 ms on disk. Total ms?
  reference_answer: Both are required in sequence.
  difficulty: 2
  format: numeric
  answer: 30
  tolerance: 0
- key: field-09
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  prompt: Each fan sees a private list of teams. What must separate reusable results?
  reference_answer: Different viewers have different lists.
  difficulty: 2
  format: choice
  options:
  - text: The viewer’s identity
    correct: true
  - text: Only the match day
    note: Different viewers have different lists.
- key: field-10
  concept: cache-invalidation
  kind: end_check
  stage: apply
  dimension: application
  prompt: A thousand fans open the same expired result together. What reduces repeated fetches immediately?
  reference_answer: One new copy can serve the group.
  difficulty: 2
  format: choice
  options:
  - text: Let all readers load independently
    note: One new copy can serve the group.
  - text: Let waiting readers share a single load
    correct: true
---

## A sports scores app {#brief}
<!-- locator: A sports scores app -->

<!-- short -->

**A sports scores app**

Keep sports scores current during a final. Decide which requests can share an answer and how long that answer remains useful.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

Which step does most of the waiting?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
