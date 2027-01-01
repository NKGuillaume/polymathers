---
slug: dm-incident-5
title: 'Incident: The account stays locked'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- state-machines
exercises:
- key: case
  concept: state-machines
  kind: check
  dimension: application
  format: steps
  reference_answer: The locked state has no outgoing event, so nothing can unlock it
  difficulty: 2
  prompt: An account locks after three wrong tries, and nothing can unlock it.
  code:
  - Three wrong tries
  - The account enters the locked state
  - No event leaves the locked state
  - The user cannot get back in
  solved:
  - A state was drawn with no way out
  - The unlock event was never planned
  - The machine is stuck
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The locked state has no outgoing event, so nothing can unlock it
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The locked state has no outgoing event, so nothing can unlock it
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The account enters the locked state
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that an unlock event exists and was not shown
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that an unlock event exists and was not shown
- key: end-case
  concept: state-machines
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "An account locks after three wrong tries, and nothing can unlock it. Which claim fits?"
  options:
  - text: "The locked state has no outgoing event, so nothing can unlock it"
    correct: true
  - text: A rounding error
    note: Rounding does not create this failure.
  reference_answer: "The locked state has no outgoing event, so nothing can unlock it"
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: state-machines -->
<!-- short -->

An account locks after three wrong tries, and nothing can unlock it.

## The diagnosis {#principle}
<!-- locator: The diagnosis -->
<!-- concept: state-machines -->
<!-- short -->

The locked state has no outgoing event, so nothing can unlock it

<!-- task: case -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: state-machines -->

The locked state has no outgoing event, so nothing can unlock it Evidence that an unlock event exists and was not shown
