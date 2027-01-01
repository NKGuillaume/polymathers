---
slug: dsa-checkpoint-3
title: 'Checkpoint: A race’s finish times'
objectives:
- What smaller copy of this problem could you solve?
concepts:
- dsa-recursive-progress
- dsa-halving-search
- merge-sort
- dsa-pivot-partition
- dsa-pivot-skew
exercises:
- key: field-01
  concept: dsa-recursive-progress
  kind: end_check
  stage: apply
  dimension: application
  prompt: A timer adds the first lap to the total of the remaining laps, returning zero when none remain.
    Which input stops immediately?
  reference_answer: No laps contribute zero seconds.
  difficulty: 2
  format: choice
  options:
  - text: An unchanged lap list
    note: No laps contribute zero seconds.
  - text: No laps
    correct: true
- key: field-02
  concept: dsa-halving-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: A timing official wants to rule out as many results as possible on either side with one comparison.
    Which of 10, 12, 17, 25 and 31 should she inspect first?
  reference_answer: The middle index is two.
  difficulty: 2
  format: numeric
  answer: 17
  tolerance: 0
- key: field-03
  concept: merge-sort
  kind: end_check
  stage: apply
  dimension: application
  prompt: Merge runners timed [2, 9] with [3, 5, 6]. What time comes third?
  reference_answer: Two and three precede five.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-04
  concept: dsa-pivot-partition
  kind: end_check
  stage: apply
  dimension: application
  prompt: Pivot time 20 splits times 16, 20, 30, 20, 14. How many remain strictly slower?
  reference_answer: Only thirty exceeds twenty.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: field-05
  concept: dsa-pivot-skew
  kind: end_check
  stage: apply
  dimension: application
  prompt: A race report sorts distinct recorded places in arrival order. What choice risks consistently skewed
    splits?
  reference_answer: The first place is the smallest.
  difficulty: 2
  format: choice
  options:
  - text: First recorded place
    correct: true
  - text: Exact median by rank
    note: The first place is the smallest.
- key: field-06
  concept: dsa-recursive-progress
  kind: end_check
  stage: apply
  dimension: application
  prompt: A list of 8 splits evenly to singletons. How many splits along one path?
  reference_answer: Eight to four to two to one.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-07
  concept: dsa-halving-search
  kind: end_check
  stage: apply
  dimension: application
  prompt: Searching a sorted list for 15 gives a middle reading of 19. Which entries survive?
  reference_answer: The time sought is lower.
  difficulty: 2
  format: choice
  options:
  - text: Earlier entries only
    correct: true
  - text: Later entries only
    note: The time sought is lower.
- key: field-08
  concept: merge-sort
  kind: end_check
  stage: apply
  dimension: application
  prompt: Starting from 32 individual results, how many rounds of joining equal runs?
  reference_answer: Each round halves the run count.
  difficulty: 2
  format: numeric
  answer: 5
  tolerance: 0
- key: field-09
  concept: dsa-pivot-partition
  kind: end_check
  stage: apply
  dimension: application
  prompt: Among 7 times, two tie the pivot and three beat it. How many are slower?
  reference_answer: Remove the three faster and two equal times.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: field-10
  concept: dsa-pivot-skew
  kind: end_check
  stage: apply
  dimension: application
  prompt: A first-place pivot scans 9 rivals, then 8. How many rivals in its third similarly skewed partition?
  reference_answer: Each split removes one.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
---

## A race’s finish times {#brief}
<!-- locator: A race’s finish times -->

<!-- short -->

**A race’s finish times**

Organize finish times for a race. Before discarding a result, check what you can assume about the order of the remaining times.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What smaller copy of this problem could you solve?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
