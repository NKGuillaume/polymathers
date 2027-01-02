---
slug: dsa-incident-6
title: 'Incident: A two-hour wait'
objectives:
- Which input would prove this method wrong?
concepts:
- greedy-algorithms
exercises:
- key: case
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: An order across campus waits two hours.
  reference_answer: A continuous supply of short jobs can starve a distant order.
  difficulty: 2
  format: steps
  code:
  - Near trips take 5 min each
  - Every dispatch picks nearest
  - New near orders arrive every 4 min
  - 'Across campus: 120 min waiting'
  solved:
  - Nearby jobs continually overtake a distant one
  - Every dispatch picks nearest
  - Prioritize jobs past a wait limit and replay arrivals. If waits stay high, check fleet capacity.
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Nearby jobs continually overtake a distant one
    wrong:
    - t: All drivers are idle
      note: A continuous supply of short jobs can starve a distant order.
    reply: A continuous supply of short jobs can starve a distant order.
  - kind: line
    isLog: true
    ask: Which log line most directly supports the claim?
    right: 2
    miss: Find a measurement that separates the two explanations.
    reply: Every dispatch picks nearest
  - kind: choice
    ask: Choose an action and a test that could overturn your explanation.
    right:
    - Prioritize jobs past a wait limit and replay arrivals. If waits stay high, check fleet capacity.
    wrong:
    - t: Always favor the shortest trip even after a deadline.
      note: A continuous supply of short jobs can starve a distant order.
    reply: A continuous supply of short jobs can starve a distant order.
- key: second-look
  concept: greedy-algorithms
  kind: check
  dimension: application
  prompt: A five-minute job is chosen 12 times in succession. How many minutes pass?
  reference_answer: Multiply twelve by five.
  difficulty: 2
  format: numeric
  answer: 60
  tolerance: 0
  case_of: case
- key: evidence
  concept: greedy-algorithms
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A five-minute job is chosen 12 times in succession. How many minutes pass?
  reference_answer: Multiply twelve by five.
  difficulty: 2
  format: numeric
  answer: 60
  tolerance: 0
- key: postmortem
  concept: greedy-algorithms
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which response tests the diagnosis?
  reference_answer: A continuous supply of short jobs can starve a distant order.
  difficulty: 2
  format: choice
  options:
  - text: Prioritize jobs past a wait limit and replay arrivals. If waits stay high, check fleet capacity.
    correct: true
  - text: Always favor the shortest trip even after a deadline.
    note: A continuous supply of short jobs can starve a distant order.
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: greedy-algorithms -->
<!-- short -->

Which input would prove this method wrong?

Whose waiting time is invisible in the dispatch score? Choose a diagnosis, point to the evidence and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
A continuous supply of short jobs can starve a distant order. Prioritize jobs past a wait limit and replay arrivals. If waits stay high, check fleet capacity.

## A two-hour wait {#read}
<!-- locator: Full text -->

Every driver takes the nearest order first, and one order across campus waits two hours.

A continuous supply of short jobs can starve a distant order. Prioritize jobs past a wait limit and replay arrivals. If waits stay high, check fleet capacity.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
