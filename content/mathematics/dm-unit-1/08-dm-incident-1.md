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
- key: second-look
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: numeric
  case_of: case
  prompt: "How many readings in the log point at the cause?"
  answer: 1
  tolerance: 0
  reference_answer: One reading forces the diagnosis.
  difficulty: 2
- key: evidence
  concept: pigeonhole-principle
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
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "A result that would overturn the preferred diagnosis"
    correct: true
  - text: "A prettier chart of the same data"
    note: A chart does not remove the cause.
  reference_answer: A result that would overturn the diagnosis.
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: pigeonhole-principle -->
<!-- short -->

Two students get the same unique 4-digit code.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Two students, one code {#read}
<!-- locator: Full text -->

Two students get the same unique 4-digit code.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
