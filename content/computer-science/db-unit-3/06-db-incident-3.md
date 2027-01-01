---
slug: db-incident-3
title: "Incident: 1,001 trips"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- db-nplus1
exercises:
- key: case
  concept: db-nplus1
  kind: check
  dimension: application
  format: steps
  reference_answer: "One query for the list and one per row is N+1 trips"
  difficulty: 2
  prompt: "The dashboard makes 1,001 trips to the database to show 1,000 learners."
  code:
  - One query fetched the list
  - Then one query ran per learner
  - That is 1 plus 1000
  - The dashboard made 1001 trips
  solved:
  - "One query for the list and one per row is N+1 trips"
  - The reading forces it
  - "Evidence the dashboard made one trip"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "One query for the list and one per row is N+1 trips"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "One query for the list and one per row is N+1 trips"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "Then one query ran per learner"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence the dashboard made one trip"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence the dashboard made one trip"
- key: second-look
  concept: db-nplus1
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
  concept: db-nplus1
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
  concept: db-nplus1
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the dashboard made one trip"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the dashboard made one trip"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: db-nplus1 -->
<!-- short -->

The dashboard makes 1,001 trips to the database to show 1,000 learners.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## 1,001 trips {#read}
<!-- locator: Full text -->

The dashboard makes 1,001 trips to the database to show 1,000 learners. One query for the list and one per row is N+1 trips

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
