---
slug: os-incident-3
title: 'Incident: Idle processor'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- os-thrashing
exercises:
- key: case
  concept: os-thrashing
  kind: check
  dimension: application
  format: steps
  reference_answer: "Thrashing, so many page faults that the processor waits on disk"
  difficulty: 2
  prompt: The server crawls while its processor sits almost idle.
  code:
  - The processor is 10% busy
  - The disk is 100% busy
  - Page faults are waiting on disk
  - The processor is idle because it is waiting
  solved:
  - Thrashing, so many page faults that the processor waits on disk
  - The reading forces it
  - Evidence the disk is idle and the processor is busy
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Thrashing, so many page faults that the processor waits on disk
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Thrashing, so many page faults that the processor waits on disk
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The disk is 100% busy
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the disk is idle and the processor is busy
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the disk is idle and the processor is busy
- key: second-look
  concept: os-thrashing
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
  concept: os-thrashing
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
  concept: os-thrashing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the disk is idle and the processor is busy"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the disk is idle and the processor is busy"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: os-thrashing -->
<!-- short -->

The server crawls while its processor sits almost idle.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Idle processor {#read}
<!-- locator: Full text -->

The server crawls while its processor sits almost idle. Thrashing, so many page faults that the processor waits on disk

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
