---
slug: db-incident-4
title: "Incident: One update vanishes"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- db-isolation
exercises:
- key: case
  concept: db-isolation
  kind: check
  dimension: application
  format: steps
  reference_answer: "Two writes with no order, so one update vanished"
  difficulty: 2
  prompt: "A learner finishes two lessons on two devices, and one update vanishes."
  code:
  - Both devices read the same progress
  - Both wrote
  - One write overwrote the other
  - One update is gone
  solved:
  - "Two writes with no order, so one update vanished"
  - The reading forces it
  - "Evidence the two writes were ordered so both survived"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "Two writes with no order, so one update vanished"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "Two writes with no order, so one update vanished"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "Both wrote"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence the two writes were ordered so both survived"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence the two writes were ordered so both survived"
- key: second-look
  concept: db-isolation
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
  concept: db-isolation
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
  concept: db-isolation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the two writes were ordered so both survived"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the two writes were ordered so both survived"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: db-isolation -->
<!-- short -->

A learner finishes two lessons on two devices, and one update vanishes.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## One update vanishes {#read}
<!-- locator: Full text -->

A learner finishes two lessons on two devices, and one update vanishes. Two writes with no order, so one update vanished

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
