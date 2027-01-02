---
slug: os-incident-1
title: 'Incident: Out of open files'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- os-processes
exercises:
- key: case
  concept: os-processes
  kind: check
  dimension: application
  format: steps
  reference_answer: The process hit its open-file limit, so new connections cannot be accepted
  difficulty: 2
  prompt: The chat server refuses new users because it has run out of open files.
  code:
  - Each connection is an open file
  - The process has a limit
  - The limit is reached
  - New users are refused
  solved:
  - The process hit its open-file limit, so new connections cannot be accepted
  - The reading forces it
  - Evidence the process still had unused file slots
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The process hit its open-file limit, so new connections cannot be accepted
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The process hit its open-file limit, so new connections cannot be accepted
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The process has a limit
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the process still had unused file slots
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the process still had unused file slots
- key: second-look
  concept: os-processes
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
  concept: os-processes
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
  concept: os-processes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the process still had unused file slots"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the process still had unused file slots"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: os-processes -->
<!-- short -->

The chat server refuses new users because it has run out of open files.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Out of open files {#read}
<!-- locator: Full text -->

The chat server refuses new users because it has run out of open files. The process hit its open-file limit, so new connections cannot be accepted

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
