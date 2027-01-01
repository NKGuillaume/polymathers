---
slug: pr-incident-3
title: 'Incident: Crash on zero'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- proof-by-cases
exercises:
- key: case
  concept: proof-by-cases
  kind: check
  dimension: application
  format: steps
  reference_answer: The cases did not cover every number, because zero was missing
  difficulty: 2
  prompt: A form handles positive and negative numbers, and crashes on zero.
  code:
  - The form handles positive numbers
  - The form handles negative numbers
  - Zero was never a case
  - The form crashes on zero
  solved:
  - The cases did not cover every number, because zero was missing
  - The reading forces it
  - Evidence that zero was handled as its own case
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The cases did not cover every number, because zero was missing
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The cases did not cover every number, because zero was missing
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The form handles negative numbers
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that zero was handled as its own case
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that zero was handled as its own case
- key: second-look
  concept: proof-by-cases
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
  concept: proof-by-cases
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
  concept: proof-by-cases
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that zero was handled as its own case"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that zero was handled as its own case"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: proof-by-cases -->
<!-- short -->

A form handles positive and negative numbers, and crashes on zero.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Crash on zero {#read}
<!-- locator: Full text -->

A form handles positive and negative numbers, and crashes on zero. The cases did not cover every number, because zero was missing

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
