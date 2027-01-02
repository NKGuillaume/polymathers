---
slug: systems-checkpoint-6
title: 'Checkpoint: An airline’s check-in'
objectives:
- Which graph tells the cause from the symptom?
concepts:
- failover-patterns
- circuit-breakers
- systems-observability
- request-tracing
- design-walkthrough
- timeline-rules
exercises:
- key: field-01
  concept: failover-patterns
  kind: end_check
  stage: apply
  dimension: application
  prompt: Check-in stops at 14:03 and resumes at 14:11. Outage minutes?
  reference_answer: Subtract the two times.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
- key: field-02
  concept: circuit-breakers
  kind: end_check
  stage: apply
  dimension: application
  prompt: The baggage desk stops sending requests after three consecutive failures. Nine calls arrive before
    the next trial. How many are refused locally if every attempted call fails?
  reference_answer: Three are attempted and six blocked.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: field-03
  concept: systems-observability
  kind: end_check
  stage: apply
  dimension: application
  prompt: Forty of 2000 boarding pass requests fail. Error percentage?
  reference_answer: Divide by 2000 and multiply by 100.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: field-04
  concept: request-tracing
  kind: end_check
  stage: apply
  dimension: application
  prompt: A kiosk spends 12 ms locally then waits for parallel seat and bag calls of 30 and 55 ms. Total ms?
  reference_answer: The slower branch adds 55.
  difficulty: 2
  format: numeric
  answer: 67
  tolerance: 0
- key: field-05
  concept: design-walkthrough
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two passengers request the same unique public itinerary alias. How should creation handle the second?
  reference_answer: The original mapping must remain intact.
  difficulty: 2
  format: choice
  options:
  - text: Reject the collision and issue a fresh code
    correct: true
  - text: Replace the first itinerary
    note: The original mapping must remain intact.
- key: field-06
  concept: timeline-rules
  kind: end_check
  stage: apply
  dimension: application
  prompt: Five gate notices each reach 140 passenger inboxes. Total inbox writes?
  reference_answer: Five batches of 140.
  difficulty: 2
  format: numeric
  answer: 700
  tolerance: 0
- key: field-07
  concept: failover-patterns
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which test demonstrates that a standby contains the latest seat assignment?
  reference_answer: Power does not establish data freshness.
  difficulty: 2
  format: choice
  options:
  - text: Check that the spare has power
    note: Power does not establish data freshness.
  - text: Read a recent marker after a controlled switch
    correct: true
- key: field-08
  concept: systems-observability
  kind: end_check
  stage: apply
  dimension: application
  prompt: Failed check-ins increase from 5 in 100 to 10 in 400. New error percentage?
  reference_answer: Ten out of four hundred is one in forty.
  difficulty: 2
  format: numeric
  answer: 2.5
  tolerance: 0
- key: field-09
  concept: request-tracing
  kind: end_check
  stage: apply
  dimension: application
  prompt: A 120 ms check-in span contains a 95 ms reservation lookup. How many ms outside that lookup?
  reference_answer: The child interval is included.
  difficulty: 2
  format: numeric
  answer: 25
  tolerance: 0
- key: field-10
  concept: timeline-rules
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which cursor handles simultaneous flight alerts without skipping a tied item?
  reference_answer: An identifier breaks timestamp ties.
  difficulty: 2
  format: choice
  options:
  - text: Time rounded to the minute alone
    note: An identifier breaks timestamp ties.
  - text: Time plus a unique alert ID
    correct: true
---

## An airline’s check-in {#brief}
<!-- locator: An airline’s check-in -->

<!-- short -->

**An airline’s check-in**

Reopen airline check-in. Track one passenger through overlapping calls and verify the final state after a disruption.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

Which graph tells the cause from the symptom?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
