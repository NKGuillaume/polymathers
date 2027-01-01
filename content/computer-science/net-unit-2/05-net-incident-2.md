---
slug: net-incident-2
title: "Incident: Freezes on hotel Wi-Fi"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- net-latency
exercises:
- key: case
  concept: net-latency
  kind: check
  dimension: application
  format: steps
  reference_answer: "The path changed, so the wait or the width changed, not the page"
  difficulty: 2
  prompt: "The page opens fine at home and freezes halfway on hotel Wi-Fi."
  code:
  - The page is the same
  - The path changed
  - The hotel path has a long wait or a thin pipe
  - The page freezes halfway
  solved:
  - "The path changed, so the wait or the width changed, not the page"
  - The reading forces it
  - "Evidence the hotel path has the same wait and the same width as home"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "The path changed, so the wait or the width changed, not the page"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "The path changed, so the wait or the width changed, not the page"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "The path changed"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence the hotel path has the same wait and the same width as home"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence the hotel path has the same wait and the same width as home"
- key: second-look
  concept: net-latency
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
  concept: net-latency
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
  concept: net-latency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the hotel path has the same wait and the same width as home"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the hotel path has the same wait and the same width as home"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: net-latency -->
<!-- short -->

The page opens fine at home and freezes halfway on hotel Wi-Fi.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Freezes on hotel Wi-Fi {#read}
<!-- locator: Full text -->

The page opens fine at home and freezes halfway on hotel Wi-Fi. The path changed, so the wait or the width changed, not the page

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
