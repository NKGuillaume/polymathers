---
slug: systems-incident-3
title: 'Incident: The famous redirect'
objectives:
- Which step does most of the waiting?
concepts:
- caching
exercises:
- key: case
  concept: caching
  kind: check
  dimension: application
  prompt: A famous link’s saved copy expires, and thousands of requests hit the database at once.
  reference_answer: Concurrent readers can all miss before the first response fills the entry.
  difficulty: 2
  format: steps
  code:
  - Same key requested 4000 times
  - Entry expires at noon
  - Source sees 4000 simultaneous reads for it
  - No writes to the mapping
  solved:
  - Readers independently reload a missing entry
  - Source sees 4000 simultaneous reads for it
  - Share one in-flight refill per key and replay. If source traffic stays high despite one refill, inspect
    other queries.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Readers independently reload a missing entry
    wrong:
    - t: Thousands of edits changed the link
      note: Concurrent readers can all miss before the first response fills the entry.
    reply: Concurrent readers can all miss before the first response fills the entry.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 3
    miss: Find a measurement that separates the two explanations.
    reply: Source sees 4000 simultaneous reads for it
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Share one in-flight refill per key and replay. If source traffic stays high despite one refill, inspect
      other queries.
    wrong:
    - t: Increase the expiry deadline but keep simultaneous reloads.
      note: Concurrent readers can all miss before the first response fills the entry.
    reply: Concurrent readers can all miss before the first response fills the entry.
- key: second-look
  concept: caching
  kind: check
  dimension: application
  prompt: If one reload serves 4000 readers, how many source calls are avoided?
  reference_answer: Only one source call remains.
  difficulty: 2
  format: numeric
  answer: 3999
  tolerance: 0
  case_of: case
- key: evidence
  concept: caching
  kind: end_check
  stage: recall
  dimension: recall
  prompt: If one reload serves 4000 readers, how many source calls are avoided?
  reference_answer: Only one source call remains.
  difficulty: 2
  format: numeric
  answer: 3999
  tolerance: 0
- key: postmortem
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: Concurrent readers can all miss before the first response fills the entry.
  difficulty: 2
  format: choice
  options:
  - text: Share one in-flight refill per key and replay. If source traffic stays high despite one refill,
      inspect other queries.
    correct: true
  - text: Increase the expiry deadline but keep simultaneous reloads.
    note: Concurrent readers can all miss before the first response fills the entry.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: caching -->
<!-- short -->

Which step does most of the waiting?

What changes at the instant a popular entry expires? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Concurrent readers can all miss before the first response fills the entry. Share one in-flight refill per key and replay. If source traffic stays high despite one refill, inspect other queries.

## The famous redirect {#read}
<!-- locator: Full text -->

A famous link’s saved copy expires, and thousands of requests hit the database at once.

Concurrent readers can all miss before the first response fills the entry. Share one in-flight refill per key and replay. If source traffic stays high despite one refill, inspect other queries.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
