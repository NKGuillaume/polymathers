---
slug: os-incident-4
title: "Incident: Yesterday's messages are gone"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- os-containers
exercises:
- key: case
  concept: os-containers
  kind: check
  dimension: application
  format: steps
  reference_answer: Nothing was mounted, so the container's files died with it
  difficulty: 2
  prompt: The chat server restarts in a fresh container, and all of yesterday's messages are gone.
  code:
  - Messages were written inside the container
  - No mount held them
  - The container stopped
  - The fresh one has an empty view
  solved:
  - Nothing was mounted, so the container's files died with it
  - The reading forces it
  - Evidence the messages were on a mount that survived
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Nothing was mounted, so the container's files died with it
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Nothing was mounted, so the container's files died with it
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: No mount held them
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the messages were on a mount that survived
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the messages were on a mount that survived
- key: second-look
  concept: os-containers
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
  concept: os-containers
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
  concept: os-containers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the messages were on a mount that survived"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the messages were on a mount that survived"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: os-containers -->
<!-- short -->

The chat server restarts in a fresh container, and all of yesterday's messages are gone.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Yesterday's messages are gone {#read}
<!-- locator: Full text -->

The chat server restarts in a fresh container, and all of yesterday's messages are gone. Nothing was mounted, so the container's files died with it

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
