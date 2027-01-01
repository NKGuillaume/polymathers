---
slug: dm-incident-5
title: 'Incident: The account stays locked'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- state-machines
exercises:
- key: case
  concept: state-machines
  kind: check
  dimension: application
  format: steps
  reference_answer: The locked state has no outgoing event, so nothing can unlock it
  difficulty: 2
  prompt: An account locks after three wrong tries, and nothing can unlock it.
  code:
  - Three wrong tries
  - The account enters the locked state
  - No event leaves the locked state
  - The user cannot get back in
  solved:
  - The locked state has no outgoing event, so nothing can unlock it
  - The reading forces it
  - Evidence that an unlock event exists and was not shown
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The locked state has no outgoing event, so nothing can unlock it
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The locked state has no outgoing event, so nothing can unlock it
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The account enters the locked state
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that an unlock event exists and was not shown
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that an unlock event exists and was not shown
- key: second-look
  concept: state-machines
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
  concept: state-machines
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
  concept: state-machines
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that an unlock event exists and was not shown"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that an unlock event exists and was not shown"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: state-machines -->
<!-- short -->

An account locks after three wrong tries, and nothing can unlock it.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## The account stays locked {#read}
<!-- locator: Full text -->

An account locks after three wrong tries, and nothing can unlock it. The locked state has no outgoing event, so nothing can unlock it

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
