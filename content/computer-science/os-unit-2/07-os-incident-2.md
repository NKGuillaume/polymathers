---
slug: os-incident-2
title: 'Incident: One message disappears'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- os-races
exercises:
- key: case
  concept: os-races
  kind: check
  dimension: application
  format: steps
  reference_answer: Two updates with no order, so one write overwrote the other
  difficulty: 2
  prompt: Two people send at the same moment, and one message disappears.
  code:
  - Both threads read the same slot
  - Both write
  - One write overwrites the other
  - One message is gone
  solved:
  - Two updates with no order, so one write overwrote the other
  - The reading forces it
  - Evidence the two writes were ordered by a lock
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Two updates with no order, so one write overwrote the other
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Two updates with no order, so one write overwrote the other
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: Both write
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the two writes were ordered by a lock
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the two writes were ordered by a lock
- key: second-look
  concept: os-races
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
  concept: os-races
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
  concept: os-races
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the two writes were ordered by a lock"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the two writes were ordered by a lock"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: os-races -->
<!-- short -->

Two people send at the same moment, and one message disappears.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## One message disappears {#read}
<!-- locator: Full text -->

Two people send at the same moment, and one message disappears. Two updates with no order, so one write overwrote the other

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
