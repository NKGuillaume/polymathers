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
  - A cycle means nothing can come first, so no schedule exists
  - The reading forces it
  - Evidence that one of the two requirements was recorded in error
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
- key: second-look
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: case
  prompt: "How many readings force the diagnosis?"
  answer: 1
  tolerance: 0
  reference_answer: One reading forces the diagnosis.
  difficulty: 2
- key: evidence
  concept: acyclic-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: "How many readings force the diagnosis?"
  answer: 1
  tolerance: 0
  reference_answer: One reading forces the diagnosis.
  difficulty: 2
- key: postmortem
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that one of the two requirements was recorded in error"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that one of the two requirements was recorded in error"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: acyclic-graphs -->
<!-- short -->

The planner cannot place two courses, because each one requires the other.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Two courses block each other {#read}
<!-- locator: Full text -->

The planner cannot place two courses, because each one requires the other. A cycle means nothing can come first, so no schedule exists

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
