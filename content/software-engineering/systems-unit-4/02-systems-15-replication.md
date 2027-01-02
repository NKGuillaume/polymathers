---
slug: systems-15-replication
title: Replication
objectives:
- A worker writes an edit to a primary. Must an asynchronous follower already show it?
- What exposes replication lag?
concepts:
- systems-replication
exercises:
- key: trace
  concept: systems-replication
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Primary commits version 8.
  items:
  - Primary commits version 8
  - Follower receives its update
  - Follower serves version 8
  reference_answer: Primary commits version 8 → Follower receives its update → Follower serves version
    8
  difficulty: 2
- key: measure
  concept: systems-replication
  kind: check
  dimension: application
  format: numeric
  prompt: One primary and two full followers store a 40 GB dataset. Total GB ignoring overhead?
  answer: 120
  tolerance: 0
  reference_answer: Each holds the whole dataset.
  difficulty: 2
- key: repair
  concept: systems-replication
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Copies do not split the dataset.
  difficulty: 2
  format: fix
  lines:
  - Count each replica as new capacity for unique records
  - Replication maintains copies of the same records
  - Asynchronous copying reduces waiting at the cost of lag and possible loss if the primary fails early
  wrong: 0
  fix: Reserve space for the same data on every full replica
  decoys:
  - Divide the database size by the replica count
  replies:
  - piece: Divide the database size by the replica count
    note: Copies do not split the dataset. Dividing by the copy count describes splitting a dataset. A
      full replica must still hold every record.
- key: decision
  concept: systems-replication
  kind: check
  dimension: application
  prompt: What exposes replication lag?
  reference_answer: Versions directly show how far a copy trails.
  difficulty: 2
  format: blanks
  text: My decision is {{Compare applied versions on different copies}}.
  decoys:
  - Count machines alone
  replies:
  - piece: Count machines alone
    note: Versions directly show how far a copy trails.
- key: new-case
  concept: systems-replication
  kind: check
  dimension: application
  prompt: A follower is 80 updates behind. With no new writes it applies 20 per second. Seconds to catch
    up?
  reference_answer: Divide the backlog by the apply rate.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
- key: another-trace
  concept: systems-replication
  kind: check
  dimension: application
  prompt: A worker writes an edit to a primary. Must an asynchronous follower already show it?
  reference_answer: The primary can acknowledge before propagation.
  difficulty: 2
  format: choice
  options:
  - text: No, delivery may lag
    correct: true
  - text: Yes, all copies commit together
    note: The primary can acknowledge before propagation.
  case_of: trace
- key: another-measure
  concept: systems-replication
  kind: check
  dimension: application
  prompt: A dataset of 25 GB has four complete copies in total. Total GB?
  reference_answer: Each copy takes 25 GB.
  difficulty: 2
  format: numeric
  answer: 100
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-replication
  prompt: A 24 GB dataset has one primary and two full backups. How many GB do the three copies occupy
    before overhead?
  answer: 72
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Multiply the logical size by three.
- key: another-decision
  concept: systems-replication
  kind: check
  dimension: application
  prompt: One primary and two full followers store a 40 GB dataset. Total GB ignoring overhead?
  reference_answer: Each holds the whole dataset.
  difficulty: 2
  format: numeric
  answer: 120
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-replication
  kind: check
  dimension: application
  prompt: A source produces 20 changes per second. Its follower processes 15. Starting together, how many
    changes behind is the copy after one minute?
  reference_answer: Five more changes accumulate each second.
  difficulty: 3
  format: numeric
  answer: 300
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-replication
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A dataset of 25 GB has four complete copies in total. Total GB?
  reference_answer: Each copy takes 25 GB.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{100}}
- key: reason
  concept: systems-replication
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What exposes replication lag?
  reference_answer: Versions directly show how far a copy trails.
  difficulty: 3
  format: choice
  options:
  - text: Count machines alone
    note: Versions directly show how far a copy trails.
  - text: Compare applied versions on different copies
    correct: true
- key: elsewhere
  concept: systems-replication
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A source produces 20 changes per second. Its follower processes 15. Starting together, how many
    changes behind is the copy after one minute?
  reference_answer: Five more changes accumulate each second.
  difficulty: 3
  format: numeric
  answer: 300
  tolerance: 0
- key: first
  concept: systems-replication
  kind: end_check
  stage: apply
  dimension: application
  prompt: A worker writes an edit to a primary. Must an asynchronous follower already show it?
  reference_answer: The primary can acknowledge before propagation.
  difficulty: 2
  format: choice
  options:
  - text: No, delivery may lag
    correct: true
  - text: Yes, all copies commit together
    note: The primary can acknowledge before propagation.
- key: sequence
  concept: systems-replication
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Primary commits version 8
  - Follower receives its update
  - Follower serves version 8
  reference_answer: Primary commits version 8 → Follower receives its update → Follower serves version
    8
  difficulty: 2
  stage: apply
---

## Replication {#prediction}
<!-- locator: Replication -->
<!-- concept: systems-replication -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-replication -->
<!-- short -->

Replication maintains copies of the same records. A synchronous write waits for specified replicas. Asynchronous copying reduces waiting at the cost of lag and possible loss if the primary fails early.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-replication -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Reserve space for the same data on every full replica. Copies do not split the dataset.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which failure can replication survive and which mistaken write might it copy?

## Replication {#read}
<!-- locator: Full text -->

**A worker writes an edit to a primary. Must an asynchronous follower already show it?** The primary can acknowledge before propagation.

Replication maintains copies of the same records. A synchronous write waits for specified replicas. Asynchronous copying reduces waiting at the cost of lag and possible loss if the primary fails early.

1. Primary commits version 8
2. Follower receives its update
3. Follower serves version 8

**One primary and two full followers store a 40 GB dataset. Total GB ignoring overhead?** Each holds the whole dataset.

Reserve space for the same data on every full replica. Copies do not split the dataset.

**What exposes replication lag?** Versions directly show how far a copy trails.

### Compare the outcomes
One logical dataset occupies 40 GB. Add full replicas without compression. How much unique data is represented?

1. 1 copy → 40 GB stored → 40 GB unique
2. 2 copies → 80 GB stored → 40 GB unique
3. 3 copies → 120 GB stored → 40 GB unique

**Watch for this mistake.** Dividing by the copy count describes splitting a dataset. A full replica must still hold every record.

**Think back.** Which failure can replication survive and which mistaken write might it copy?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
