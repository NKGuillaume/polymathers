---
slug: hcw-incident-1
title: 'Incident: The high score turns negative'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- hcw-overflow
exercises:
- key: case
  concept: hcw-overflow
  kind: check
  dimension: application
  format: steps
  reference_answer: Adding one at the top of a fixed width flips the high bit, which reads as negative
  difficulty: 2
  prompt: The best player's high score turns negative overnight.
  code:
  - The score is stored in a fixed width
  - One more point was added at the top of the range
  - The high bit flipped on
  - The score reads as negative
  solved:
  - Adding one at the top of a fixed width flips the high bit, which reads as negative
  - The reading forces it
  - Evidence the score is stored in a width that still had room
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Adding one at the top of a fixed width flips the high bit, which reads as negative
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Adding one at the top of a fixed width flips the high bit, which reads as negative
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: One more point was added at the top of the range
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the score is stored in a width that still had room
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the score is stored in a width that still had room
- key: second-look
  concept: hcw-overflow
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
  concept: hcw-overflow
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
  concept: hcw-overflow
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the score is stored in a width that still had room"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the score is stored in a width that still had room"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: hcw-overflow -->
<!-- short -->

The best player's high score turns negative overnight.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## The high score turns negative {#read}
<!-- locator: Full text -->

The best player's high score turns negative overnight. Adding one at the top of a fixed width flips the high bit, which reads as negative

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
