---
slug: hcw-incident-2
title: 'Incident: Illegal instruction'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- hcw-assembly
exercises:
- key: case
  concept: hcw-assembly
  kind: check
  dimension: application
  format: steps
  reference_answer: The bits include an instruction the older processor has no decode for
  difficulty: 2
  prompt: The game runs on your laptop, and an older phone stops with illegal instruction.
  code:
  - The game is the same bits
  - The phone cannot decode one instruction
  - Decode rejects it
  - The phone stops
  solved:
  - The bits include an instruction the older processor has no decode for
  - The reading forces it
  - Evidence the phone can decode every instruction in the game
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The bits include an instruction the older processor has no decode for
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The bits include an instruction the older processor has no decode for
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The phone cannot decode one instruction
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the phone can decode every instruction in the game
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the phone can decode every instruction in the game
- key: second-look
  concept: hcw-assembly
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
  concept: hcw-assembly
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
  concept: hcw-assembly
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the phone can decode every instruction in the game"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the phone can decode every instruction in the game"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: hcw-assembly -->
<!-- short -->

The game runs on your laptop, and an older phone stops with illegal instruction.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Illegal instruction {#read}
<!-- locator: Full text -->

The game runs on your laptop, and an older phone stops with illegal instruction. The bits include an instruction the older processor has no decode for

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
