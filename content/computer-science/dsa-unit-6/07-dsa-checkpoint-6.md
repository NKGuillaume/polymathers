---
slug: dsa-checkpoint-6
title: 'Checkpoint: A travel planner'
objectives:
- Which input would prove this method wrong?
concepts:
- greedy-algorithms
- backtracking-search
- dsa-saved-results
- dsa-state-choice
- dynamic-programming
exercises:
- key: field-01
  concept: greedy-algorithms
  kind: end_check
  stage: apply
  dimension: application
  prompt: A cheap flight misses the last train. What disproves cheapest-first for minimizing total cost?
  reference_answer: Only a better complete itinerary overturns the claim.
  difficulty: 2
  format: choice
  options:
  - text: A second cheap flight that also misses
    note: Only a better complete itinerary overturns the claim.
  - text: A dearer flight with lower total door-to-door cost
    correct: true
- key: field-02
  concept: backtracking-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: A route planner books two different cities from four in order. How many possible ordered pairs?
  reference_answer: Four choices leave three.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
- key: field-03
  concept: dsa-saved-results
  kind: end_check
  stage: apply
  dimension: application
  prompt: The same suffix trip is priced 11 times with identical data and a permanent cache. How many prices
    can be reused?
  reference_answer: Only the first calculation is needed.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
- key: field-04
  concept: dsa-state-choice
  kind: end_check
  stage: apply
  dimension: application
  prompt: A pass grants one free ride. Two trips reach the same city, one with the pass unused. What must
    a key include?
  reference_answer: Remaining costs differ.
  difficulty: 2
  format: choice
  options:
  - text: The color of the suitcase
    note: Remaining costs differ.
  - text: Whether the pass remains
    correct: true
- key: field-05
  concept: dynamic-programming
  kind: end_check
  stage: apply
  dimension: application
  prompt: An island has ferries jumping one or two stops. With one way at the start and one at stop 1, how
    many ways to stop 4?
  reference_answer: The counts are one, one, two, three, five.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-06
  concept: greedy-algorithms
  kind: end_check
  stage: apply
  dimension: application
  prompt: Three short excursions fit the time of one long one. If maximizing excursion count, how many more
    can the short plan fit?
  reference_answer: Three minus one.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: field-07
  concept: backtracking-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: A tentative trip uses the only refundable ticket and fails. What must be restored?
  reference_answer: The next branch must start with the original options.
  difficulty: 2
  format: choice
  options:
  - text: Ticket availability
    correct: true
  - text: Only the destination label
    note: The next branch must start with the original options.
- key: field-08
  concept: dsa-saved-results
  kind: end_check
  stage: apply
  dimension: application
  prompt: A timetable changes daily. Which cached quote risks being stale?
  reference_answer: The old key merges different prices.
  difficulty: 2
  format: choice
  options:
  - text: A quote keyed only by route
    correct: true
  - text: A quote keyed by route and current schedule version
    note: The old key merges different prices.
- key: field-09
  concept: dsa-state-choice
  kind: end_check
  stage: apply
  dimension: application
  prompt: Six towns and three possible day numbers make how many pairs?
  reference_answer: Six times three.
  difficulty: 2
  format: numeric
  answer: 18
  tolerance: 0
- key: field-10
  concept: dynamic-programming
  kind: end_check
  stage: apply
  dimension: application
  prompt: Yesterday’s two route counts were 13 and 21. A new stop receives both sets without overlap. How
    many routes?
  reference_answer: Add the disjoint possibilities.
  difficulty: 2
  format: numeric
  answer: 34
  tolerance: 0
---

## A travel planner {#brief}
<!-- locator: A travel planner -->

<!-- short -->

**A travel planner**

Build a travel plan under constraints. Keep track of what is still possible after each choice and which decisions can be undone.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

Which input would prove this method wrong?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
