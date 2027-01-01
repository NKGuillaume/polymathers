---
slug: pr-incident-5
title: 'Incident: Never ends on one item'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- termination
exercises:
- key: case
  concept: termination
  kind: check
  dimension: application
  format: steps
  reference_answer: The measure does not shrink on a one-item list, so nothing forces the loop to stop
  difficulty: 2
  prompt: A search that worked for months never ends on a list with one item.
  code:
  - The search worked on long lists
  - On a one-item list the measure does not shrink
  - The loop never reaches zero
  - The search never ends
  solved:
  - The measure does not shrink on a one-item list, so nothing forces the loop to stop
  - The reading forces it
  - Evidence that the unchecked count drops on a one-item list
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The measure does not shrink on a one-item list, so nothing forces the loop to stop
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The measure does not shrink on a one-item list, so nothing forces the loop to stop
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: On a one-item list the measure does not shrink
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that the unchecked count drops on a one-item list
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that the unchecked count drops on a one-item list
- key: second-look
  concept: termination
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
  concept: termination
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
  concept: termination
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that the unchecked count drops on a one-item list"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that the unchecked count drops on a one-item list"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: termination -->
<!-- short -->

A search that worked for months never ends on a list with one item.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Never ends on one item {#read}
<!-- locator: Full text -->

A search that worked for months never ends on a list with one item. The measure does not shrink on a one-item list, so nothing forces the loop to stop

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
