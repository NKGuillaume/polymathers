---
slug: pr-incident-2
title: 'Incident: Two files, one name'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- one-to-one-and-onto
exercises:
- key: case
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: steps
  reference_answer: A shared name means two inputs have one output, so the map is not one-to-one
  difficulty: 2
  prompt: Every uploaded file gets a short name, and two files overwrite each other.
  code:
  - Each file is given a short name
  - Two different files receive the same name
  - The second write replaces the first
  - The naming is not one-to-one
  solved:
  - A shared name means two inputs have one output, so the map is not one-to-one
  - The reading forces it
  - Evidence that every file received a distinct name
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - A shared name means two inputs have one output, so the map is not one-to-one
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: A shared name means two inputs have one output, so the map is not one-to-one
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: Two different files receive the same name
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that every file received a distinct name
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that every file received a distinct name
- key: second-look
  concept: one-to-one-and-onto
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
  concept: one-to-one-and-onto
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
  concept: one-to-one-and-onto
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that every file received a distinct name"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that every file received a distinct name"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: one-to-one-and-onto -->
<!-- short -->

Every uploaded file gets a short name, and two files overwrite each other.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Two files, one name {#read}
<!-- locator: Full text -->

Every uploaded file gets a short name, and two files overwrite each other. A shared name means two inputs have one output, so the map is not one-to-one

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
