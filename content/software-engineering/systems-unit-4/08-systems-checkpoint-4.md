---
slug: systems-checkpoint-4
title: 'Checkpoint: A hospital network'
objectives:
- What can two copies disagree about?
concepts:
- sql-or-nosql
- systems-replication
- systems-sharding
- copies-along-the-ring
- consistency-choices
- systems-partition-tradeoff
exercises:
- key: field-01
  concept: sql-or-nosql
  kind: end_check
  stage: apply
  dimension: application
  prompt: A hospital network needs to join facilities, rooms and reservations and enforce relationships. What
    supports this directly?
  reference_answer: Related rows and joins express the requirement.
  difficulty: 2
  format: choice
  options:
  - text: Relational tables with constraints
    correct: true
  - text: A collection of unrelated opaque blobs
    note: Related rows and joins express the requirement.
- key: field-02
  concept: systems-replication
  kind: end_check
  stage: apply
  dimension: application
  prompt: Four hospitals each keep a complete 75 GB facility directory. Combined GB?
  reference_answer: Every location keeps all 75 GB.
  difficulty: 2
  format: numeric
  answer: 300
  tolerance: 0
- key: field-03
  concept: systems-sharding
  kind: end_check
  stage: apply
  dimension: application
  prompt: A directory splits 27000 visits between two sites. The west site owns 19000. How many belong to
    the east?
  reference_answer: There is no overlap, so subtract the western share.
  difficulty: 2
  format: numeric
  answer: 8000
  tolerance: 0
- key: field-04
  concept: copies-along-the-ring
  kind: end_check
  stage: apply
  dimension: application
  prompt: Directory owners sit clockwise at 12, 44 and 73. Which position receives location 80?
  reference_answer: The lookup passes the end and wraps.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: field-05
  concept: consistency-choices
  kind: end_check
  stage: apply
  dimension: application
  prompt: A schedule changes at 08:10 and reaches a branch at 08:17. Delay in minutes?
  reference_answer: The copy takes seven minutes to catch up.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: field-06
  concept: systems-partition-tradeoff
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two disconnected desks request the same last room. Which rule prevents conflicting final confirmations?
  reference_answer: A disconnected desk may have to wait.
  difficulty: 2
  format: choice
  options:
  - text: Require a single reachable booking authority
    correct: true
  - text: Let every isolated site confirm
    note: A disconnected desk may have to wait.
- key: field-07
  concept: systems-sharding
  kind: end_check
  stage: apply
  dimension: application
  prompt: Clinic A generates 700 of 1000 directory queries. If routed by clinic, minimum percentage at its
    owner?
  reference_answer: This clinic alone accounts for seven tenths.
  difficulty: 2
  format: numeric
  answer: 70
  tolerance: 0
- key: field-08
  concept: systems-replication
  kind: end_check
  stage: apply
  dimension: application
  prompt: What distinguishes copying the whole directory from dividing it?
  reference_answer: A full copy preserves every entry.
  difficulty: 2
  format: choice
  options:
  - text: Each site holds every building
    correct: true
  - text: Each building belongs to only one site
    note: A full copy preserves every entry.
- key: field-09
  concept: copies-along-the-ring
  kind: end_check
  stage: apply
  dimension: application
  prompt: Add owner 35 between 20 and 60. Of locations 18, 28, 35 and 49 how many change hands?
  reference_answer: Only 28 and 35 reach the new owner first.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: field-10
  concept: consistency-choices
  kind: end_check
  stage: apply
  dimension: application
  prompt: After an administrator edits a room, what gives reliable immediate confirmation?
  reference_answer: A random branch can lag.
  difficulty: 2
  format: choice
  options:
  - text: Require the saved revision on the next read
    correct: true
  - text: Pick an arbitrary branch
    note: A random branch can lag.
---

## A hospital network {#brief}
<!-- locator: A hospital network -->

<!-- short -->

**A hospital network**

Connect a hospital network. Track which version each site can see before accepting a read or confirming a change.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What can two copies disagree about?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
