---
slug: systems-incident-6
title: 'Incident: A stale promotion'
objectives:
- Which graph tells the cause from the symptom?
concepts:
- failover-patterns
exercises:
- key: case
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: The main database dies, the backup takes over, and its data is two days old.
  reference_answer: Availability and freshness are separate checks. The recovery point is two days old.
  difficulty: 2
  format: steps
  code:
  - Primary fails on Friday at 09:00
  - Backup answers health probes
  - Last applied write is Wednesday at 09:00
  - Routing switches in 12 seconds
  solved:
  - The backup is reachable but out of date
  - Last applied write is Wednesday at 09:00
  - Rehearse with a recent marker and check replication age. If the marker survives while older records vanish,
    inspect restoration filters.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The backup is reachable but out of date
    wrong:
    - t: Routing never switched
      note: Availability and freshness are separate checks. The recovery point is two days old.
    reply: Availability and freshness are separate checks. The recovery point is two days old.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: Last applied write is Wednesday at 09:00
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Rehearse with a recent marker and check replication age. If the marker survives while older records
      vanish, inspect restoration filters.
    wrong:
    - t: Treat fast routing as proof of complete recovery.
      note: Availability and freshness are separate checks. The recovery point is two days old.
    reply: Availability and freshness are separate checks. The recovery point is two days old.
- key: second-look
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: How many hours of changes fall between those two timestamps?
  reference_answer: Two complete days contain 48 hours.
  difficulty: 2
  format: numeric
  answer: 48
  tolerance: 0
  case_of: case
- key: evidence
  concept: failover-patterns
  kind: end_check
  stage: recall
  dimension: recall
  prompt: How many hours of changes fall between those two timestamps?
  reference_answer: Two complete days contain 48 hours.
  difficulty: 2
  format: numeric
  answer: 48
  tolerance: 0
- key: postmortem
  concept: failover-patterns
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Availability and freshness are separate checks. The recovery point is two days old.
  difficulty: 2
  format: choice
  options:
  - text: Rehearse with a recent marker and check replication age. If the marker survives while older records
      vanish, inspect restoration filters.
    correct: true
  - text: Treat fast routing as proof of complete recovery.
    note: Availability and freshness are separate checks. The recovery point is two days old.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: failover-patterns -->
<!-- short -->

Which graph tells the cause from the symptom?

Which successful check could give false confidence about the recovery? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Availability and freshness are separate checks. The recovery point is two days old. Rehearse with a recent marker and check replication age. If the marker survives while older records vanish, inspect restoration filters.

## A stale promotion {#read}
<!-- locator: Full text -->

The main database dies, the backup takes over, and its data is two days old.

Availability and freshness are separate checks. The recovery point is two days old. Rehearse with a recent marker and check replication age. If the marker survives while older records vanish, inspect restoration filters.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
