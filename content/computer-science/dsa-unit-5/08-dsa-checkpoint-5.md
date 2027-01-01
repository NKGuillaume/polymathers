---
slug: dsa-checkpoint-5
title: 'Checkpoint: A subway map'
objectives:
- What are the dots, and what are the lines?
concepts:
- dsa-graph-model
- dsa-graph-storage
- breadth-first-search
- dsa-depth-walk
- dsa-dependency-order
- dsa-weighted-paths
exercises:
- key: field-01
  concept: dsa-graph-model
  kind: end_check
  stage: apply
  dimension: application
  prompt: A train runs east only. How many directed edges represent one leg?
  reference_answer: No westbound move is legal.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: field-02
  concept: dsa-graph-storage
  kind: end_check
  stage: apply
  dimension: application
  prompt: A transit authority reserves one cell per ordered pair across 20 stations. How many cells?
  reference_answer: The matrix is twenty by twenty.
  difficulty: 2
  format: numeric
  answer: 400
  tolerance: 0
- key: field-03
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: A direct express takes 15 minutes. Two local hops take 8. Which does a minimum-hop search choose?
  reference_answer: One edge beats two.
  difficulty: 2
  format: choice
  options:
  - text: Express
    correct: true
  - text: Local
    note: One edge beats two.
- key: field-04
  concept: dsa-depth-walk
  kind: end_check
  stage: apply
  dimension: application
  prompt: A surveyor follows each tunnel as far as possible, then retraces the route one junction at a time.
    Which unfinished fork comes next?
  reference_answer: The most recent decision unwinds first.
  difficulty: 2
  format: choice
  options:
  - text: Most recent unfinished fork
    correct: true
  - text: Earliest unfinished fork
    note: The most recent decision unwinds first.
- key: field-05
  concept: dsa-dependency-order
  kind: end_check
  stage: apply
  dimension: application
  prompt: A signal test needs both wiring and power. Wiring is complete. How many unmet prerequisites remain?
  reference_answer: Power is still needed.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: field-06
  concept: dsa-weighted-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: Direct fare 12 competes with fares 3, 2 and 4 along a detour. Cheapest total?
  reference_answer: The detour saves three.
  difficulty: 2
  format: numeric
  answer: 9
  tolerance: 0
- key: field-07
  concept: dsa-graph-model
  kind: end_check
  stage: apply
  dimension: application
  prompt: If a transfer pass changes available trains, what belongs in a state?
  reference_answer: Legal onward moves differ.
  difficulty: 2
  format: choice
  options:
  - text: Station and pass status
    correct: true
  - text: Only station
    note: Legal onward moves differ.
- key: field-08
  concept: dsa-graph-storage
  kind: end_check
  stage: apply
  dimension: application
  prompt: A sparse subway map has 35 two-way links. Count all entries in its neighbor lists.
  reference_answer: Both endpoints list each connection.
  difficulty: 2
  format: numeric
  answer: 70
  tolerance: 0
- key: field-09
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: Trains run along a single line of four consecutive stations. Starting at the terminus, how many
    station intervals until the opposite end?
  reference_answer: Four station markers enclose three intervals.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-10
  concept: dsa-dependency-order
  kind: end_check
  stage: apply
  dimension: application
  prompt: Each of two tunnel projects requires the other to finish first. What blocks scheduling?
  reference_answer: Neither can start.
  difficulty: 2
  format: choice
  options:
  - text: A tie between ready jobs
    note: Neither can start.
  - text: A cycle
    correct: true
---

## A subway map {#brief}
<!-- locator: A subway map -->

<!-- short -->

**A subway map**

Plan a subway trip. Decide whether each rider cares about stops, direction or total cost before choosing a route.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What are the dots, and what are the lines?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
