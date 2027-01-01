---
slug: dm-incident-2
title: 'Incident: Lockers skipped'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- modular-arithmetic
exercises:
- key: case
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: steps
  reference_answer: A step of 2 never changes parity, so half the lockers are unreachable
  difficulty: 2
  prompt: A program that jumps two lockers at a time never uses half of them.
  code:
  - Lockers are numbered
  - The step is 2
  - Odd lockers are never visited
  - Half the lockers stay empty
  solved:
  - A step of 2 never changes parity, so half the lockers are unreachable
  - The reading forces it
  - Evidence the step size shares no factor with the number of lockers
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - A step of 2 never changes parity, so half the lockers are unreachable
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: A step of 2 never changes parity, so half the lockers are unreachable
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The step is 2
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the step size shares no factor with the number of lockers
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the step size shares no factor with the number of lockers
- key: second-look
  concept: modular-arithmetic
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
  concept: modular-arithmetic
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
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the step size shares no factor with the number of lockers"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the step size shares no factor with the number of lockers"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: modular-arithmetic -->
<!-- short -->

A program that jumps two lockers at a time never uses half of them.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Lockers skipped {#read}
<!-- locator: Full text -->

A program that jumps two lockers at a time never uses half of them. A step of 2 never changes parity, so half the lockers are unreachable

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
