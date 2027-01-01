---
slug: dm-incident-1
title: 'Incident: Two students, one code'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- pigeonhole-principle
exercises:
- key: case
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: steps
  reference_answer: More students than distinct codes forces a shared code
  difficulty: 2
  prompt: Two students get the same unique 4-digit code.
  code:
  - Codes are 4 digits
  - More students than codes were issued
  - Two students share a code
  - The system called every code unique
  solved:
  - More items than boxes
  - A repeat was forced
  - The unique claim failed
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - More students than distinct codes forces a shared code
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: More students than distinct codes forces a shared code
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: More students than codes were issued
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that more distinct codes were issued than students
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that more distinct codes were issued than students
- key: end-case
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two students get the same unique 4-digit code. Which claim fits?"
  options:
  - text: "More students than distinct codes forces a shared code"
    correct: true
  - text: A rounding error
    note: Rounding does not create this failure.
  reference_answer: "More students than distinct codes forces a shared code"
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: pigeonhole-principle -->
<!-- short -->

Two students get the same unique 4-digit code.

## The diagnosis {#principle}
<!-- locator: The diagnosis -->
<!-- concept: pigeonhole-principle -->
<!-- short -->

More students than distinct codes forces a shared code

<!-- task: case -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: pigeonhole-principle -->

More students than distinct codes forces a shared code Evidence that more distinct codes were issued than students
