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
  - A step of 2 stays on one parity
  - The other parity is unreachable
  - The modulus split the lockers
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
- key: end-case
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A program that jumps two lockers at a time never uses half of them. Which claim fits?"
  options:
  - text: "A step of 2 never changes parity, so half the lockers are unreachable"
    correct: true
  - text: A rounding error
    note: Rounding does not create this failure.
  reference_answer: "A step of 2 never changes parity, so half the lockers are unreachable"
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: modular-arithmetic -->
<!-- short -->

A program that jumps two lockers at a time never uses half of them.

## The diagnosis {#principle}
<!-- locator: The diagnosis -->
<!-- concept: modular-arithmetic -->
<!-- short -->

A step of 2 never changes parity, so half the lockers are unreachable

<!-- task: case -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: modular-arithmetic -->

A step of 2 never changes parity, so half the lockers are unreachable Evidence the step size shares no factor with the number of lockers
