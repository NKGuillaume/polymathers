---
slug: pr-incident-1
title: 'Incident: One backup covers them all'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- quantifier-order
exercises:
- key: case
  concept: quantifier-order
  kind: check
  dimension: application
  format: steps
  reference_answer: Every has a backup and one covers all are different claims, and the second is stronger
  difficulty: 2
  prompt: The report says every database has a backup. It turns out one backup covers them all.
  code:
  - The report says every database has a backup
  - One backup file covers every database
  - The two claims were treated as the same
  - A single failure would wipe every database
  solved:
  - Every has a backup and one covers all are different claims, and the second is stronger
  - The reading forces it
  - Evidence that each database has its own separate backup
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Every has a backup and one covers all are different claims, and the second is stronger
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Every has a backup and one covers all are different claims, and the second is stronger
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: One backup file covers every database
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that each database has its own separate backup
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that each database has its own separate backup
- key: second-look
  concept: quantifier-order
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
  concept: quantifier-order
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
  concept: quantifier-order
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that each database has its own separate backup"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that each database has its own separate backup"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: quantifier-order -->
<!-- short -->

The report says every database has a backup. It turns out one backup covers them all.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## One backup covers them all {#read}
<!-- locator: Full text -->

The report says every database has a backup. It turns out one backup covers them all. Every has a backup and one covers all are different claims, and the second is stronger

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
