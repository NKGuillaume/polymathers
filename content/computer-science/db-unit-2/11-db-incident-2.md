---
slug: db-incident-2
title: "Incident: Points counted twice"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- db-double
exercises:
- key: case
  concept: db-double
  kind: check
  dimension: application
  format: steps
  reference_answer: "The join multiplied rows, so a count after it counted some learners twice"
  difficulty: 2
  prompt: "After a join, some learners' points are counted twice."
  code:
  - The join matched more than one row per learner
  - The count ran after the join
  - Extra rows were counted
  - The points are doubled
  solved:
  - "The join multiplied rows, so a count after it counted some learners twice"
  - The reading forces it
  - "Evidence each learner matched exactly one row"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "The join multiplied rows, so a count after it counted some learners twice"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "The join multiplied rows, so a count after it counted some learners twice"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "The count ran after the join"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence each learner matched exactly one row"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence each learner matched exactly one row"
- key: second-look
  concept: db-double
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
  concept: db-double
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
  concept: db-double
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence each learner matched exactly one row"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence each learner matched exactly one row"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: db-double -->
<!-- short -->

After a join, some learners' points are counted twice.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Points counted twice {#read}
<!-- locator: Full text -->

After a join, some learners' points are counted twice. The join multiplied rows, so a count after it counted some learners twice

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
