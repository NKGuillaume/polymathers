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
      note: Rounding does not create a shared code.
    reply: More items than boxes forces a share.
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for more students than codes.
    reply: More students than codes were issued
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that more distinct codes were issued than students
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: More codes than students would remove the force.
- key: second-look
  concept: pigeonhole-principle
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
  - text: "Count the codes actually issued"
    correct: true
  - text: "Reprint the codes in a new font"
    note: A font does not change how many codes exist.
  reference_answer: Count the codes. More students than codes forces a share.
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

Two students get the same unique 4-digit code. More students than codes forces a share.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
