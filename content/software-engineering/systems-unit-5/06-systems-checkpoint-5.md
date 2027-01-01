---
slug: systems-checkpoint-5
title: 'Checkpoint: A payment service'
objectives:
- What happens if this runs twice?
concepts:
- message-queues
- systems-pub-sub
- systems-retry-budget
- idempotent-operations
exercises:
- key: field-01
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  prompt: A payment worker starts with 12 receipts, processes 7 and receives 9. Pending count?
  reference_answer: Twelve minus seven plus nine.
  difficulty: 2
  format: numeric
  answer: 14
  tolerance: 0
- key: field-02
  concept: systems-pub-sub
  kind: end_check
  stage: apply
  dimension: application
  prompt: Both fraud detection and accounting need every settlement. A third team also needs a complete independent
    stream. How many subscriptions should the three teams have in total?
  reference_answer: One per audience lets each advance independently.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-03
  concept: systems-retry-budget
  kind: end_check
  stage: apply
  dimension: application
  prompt: A payment attempt waits 150 ms, pauses 45 ms and succeeds after 90 ms more. Total ms?
  reference_answer: Sum both attempts and the pause.
  difficulty: 2
  format: numeric
  answer: 285
  tolerance: 0
- key: field-04
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  prompt: A purchase confirmation gets lost. What distinguishes a replay from another purchase?
  reference_answer: Repeated delivery must carry the original intent.
  difficulty: 2
  format: choice
  options:
  - text: The retry’s arrival time
    note: Repeated delivery must carry the original intent.
  - text: A stable purchase operation key
    correct: true
- key: field-05
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  prompt: A worker records a payout then dies before acknowledgement. What might the next worker see?
  reference_answer: A queue can redeliver unacknowledged work.
  difficulty: 2
  format: choice
  options:
  - text: Guaranteed absence of that job
    note: A queue can redeliver unacknowledged work.
  - text: The same payout job
    correct: true
- key: field-06
  concept: systems-pub-sub
  kind: end_check
  stage: apply
  dimension: application
  prompt: Six workers share a single subscription with no redeliveries. A batch has 35 events. Total deliveries
    across those workers?
  reference_answer: The workers compete for one stream.
  difficulty: 2
  format: numeric
  answer: 35
  tolerance: 0
- key: field-07
  concept: systems-retry-budget
  kind: end_check
  stage: apply
  dimension: application
  prompt: Twenty clients each make an initial attempt and at most three retries. Maximum calls?
  reference_answer: Four attempts per client.
  difficulty: 2
  format: numeric
  answer: 80
  tolerance: 0
- key: field-08
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  prompt: A ledger receives P, Q, P, Q, Q, R with identical payloads per key. Count intended payments.
  reference_answer: One effect per key.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-09
  concept: systems-retry-budget
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which change spreads a large group of retries over time?
  reference_answer: A common pause moves the burst intact.
  difficulty: 2
  format: choice
  options:
  - text: Randomize each wait within bounds
    correct: true
  - text: Give everyone the same longer pause
    note: A common pause moves the burst intact.
- key: field-10
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  prompt: A client reuses a payment key for a different currency. What should happen?
  reference_answer: The key belongs to the first operation.
  difficulty: 2
  format: choice
  options:
  - text: Reject the mismatched intent
    correct: true
  - text: Replay the old amount as a new payment
    note: The key belongs to the first operation.
---

## A payment service {#brief}
<!-- locator: A payment service -->

<!-- short -->

**A payment service**

Trace a payment through a timeout. Count attempts separately from business effects and keep evidence that survives a worker failure.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What happens if this runs twice?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
