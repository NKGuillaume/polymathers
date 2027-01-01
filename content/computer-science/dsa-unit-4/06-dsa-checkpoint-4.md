---
slug: dsa-checkpoint-4
title: 'Checkpoint: An emergency room'
objectives:
- What does each step let you rule out?
concepts:
- dsa-tree-paths
- binary-search-trees
- dsa-tree-balance
- heaps
exercises:
- key: field-01
  concept: dsa-tree-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: A hospital directory path runs hospital, floor, wing, room. Depth of room if hospital is root?
  reference_answer: Three links separate them.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
- key: field-02
  concept: binary-search-trees
  kind: end_check
  stage: apply
  dimension: application
  prompt: An ID tree starts at 70 and goes left to 40. Where does 55 go next?
  reference_answer: It lies between the two bounds.
  difficulty: 2
  format: choice
  options:
  - text: Right of 40
    correct: true
  - text: Left of 40
    note: It lies between the two bounds.
- key: field-03
  concept: dsa-tree-balance
  kind: end_check
  stage: apply
  dimension: application
  prompt: At every branch, a directory permits a height difference of at most one. With heights 4 and 3, does
    this branch pass?
  reference_answer: The difference is one.
  difficulty: 2
  format: choice
  options:
  - text: 'Yes'
    correct: true
  - text: 'No'
    note: The difference is one.
- key: field-04
  concept: heaps
  kind: end_check
  stage: apply
  dimension: application
  prompt: Smaller priority codes come first. Insert 4, 8, 1, 5. Which code is extracted first?
  reference_answer: The minimum sits at the root.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: field-05
  concept: dsa-tree-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: A full directory has one root, two desks and two windows under each desk. Total nodes?
  reference_answer: One plus two plus four.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: field-06
  concept: binary-search-trees
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which traversal returns chart IDs from low to high in a search tree?
  reference_answer: Every smaller ID must appear before its ancestor.
  difficulty: 2
  format: choice
  options:
  - text: Node before both branches
    note: Every smaller ID must appear before its ancestor.
  - text: Left, node, right
    correct: true
- key: field-07
  concept: dsa-tree-balance
  kind: end_check
  stage: apply
  dimension: application
  prompt: Sorted IDs make a long right spine. Which edit can shorten it while preserving lookup order?
  reference_answer: Rotations preserve the sorted sequence.
  difficulty: 2
  format: choice
  options:
  - text: Left rotations with bounds preserved
    correct: true
  - text: Swap the smallest and largest labels
    note: Rotations preserve the sorted sequence.
- key: field-08
  concept: heaps
  kind: end_check
  stage: apply
  dimension: application
  prompt: Remove two minima from priorities 5, 7, 1, 9. Which value is now smallest?
  reference_answer: One and five have gone.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: field-09
  concept: dsa-tree-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: A terminal room has no descendants. What is its own subtree height?
  reference_answer: No edge lies below it.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: field-10
  concept: heaps
  kind: end_check
  stage: apply
  dimension: application
  prompt: The smallest triage code must always sit at the top of a branching waiting list. Which local rule
    guarantees this throughout the list?
  reference_answer: Comparisons run along edges.
  difficulty: 2
  format: choice
  options:
  - text: No child outranks its parent
    correct: true
  - text: All siblings are sorted
    note: Comparisons run along edges.
---

## An emergency room {#brief}
<!-- locator: An emergency room -->

<!-- short -->

**An emergency room**

Manage a queue of emergency cases. Distinguish arrival order, urgency and the cost of finding a record.

Make ten decisions independently. For each miss, identify the assumption you would check first on a second attempt.

## Before you start {#read}
<!-- locator: Full text -->

What does each step let you rule out?

Use only what you learned in this unit. Check your units and test a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [MIT 6.006 lecture notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/)
- [Open Data Structures](https://opendatastructures.org/ods-python/)
