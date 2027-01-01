---
slug: dm-incident-4
title: 'Incident: Two courses block each other'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- acyclic-graphs
exercises:
- key: case
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: steps
  reference_answer: A cycle means nothing can come first, so no schedule exists
  difficulty: 2
  prompt: The planner cannot place two courses, because each one requires the other.
  code:
  - Course A requires B
  - Course B requires A
  - The arrows form a cycle
  - No course can be first
  solved:
  - The arrows loop
  - Nothing can come first
  - No schedule exists
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - A cycle means nothing can come first, so no schedule exists
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: A cycle means nothing can come first, so no schedule exists
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: Course B requires A
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that one of the two requirements was recorded in error
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that one of the two requirements was recorded in error
- key: end-case
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The planner cannot place two courses, because each one requires the other. Which claim fits?"
  options:
  - text: "A cycle means nothing can come first, so no schedule exists"
    correct: true
  - text: A rounding error
    note: Rounding does not create this failure.
  reference_answer: "A cycle means nothing can come first, so no schedule exists"
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: acyclic-graphs -->
<!-- short -->

The planner cannot place two courses, because each one requires the other.

## The diagnosis {#principle}
<!-- locator: The diagnosis -->
<!-- concept: acyclic-graphs -->
<!-- short -->

A cycle means nothing can come first, so no schedule exists

<!-- task: case -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: acyclic-graphs -->

A cycle means nothing can come first, so no schedule exists Evidence that one of the two requirements was recorded in error
