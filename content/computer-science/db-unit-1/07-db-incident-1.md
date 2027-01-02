---
slug: db-incident-1
title: "Incident: Half the app shows the old email"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- db-normal
exercises:
- key: case
  concept: db-normal
  kind: check
  dimension: application
  format: steps
  reference_answer: "The email was stored more than once, so a change could disagree with itself"
  difficulty: 2
  prompt: "A learner changes their email, and half the app still shows the old one."
  code:
  - The email was stored in more than one place
  - Only some copies were updated
  - The others still hold the old email
  - Half the app shows the old one
  solved:
  - "The email was stored more than once, so a change could disagree with itself"
  - The reading forces it
  - "Evidence the email lived in exactly one place"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "The email was stored more than once, so a change could disagree with itself"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "The email was stored more than once, so a change could disagree with itself"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "Only some copies were updated"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence the email lived in exactly one place"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence the email lived in exactly one place"
- key: second-look
  concept: db-normal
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
  concept: db-normal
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
  concept: db-normal
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the email lived in exactly one place"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the email lived in exactly one place"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: db-normal -->
<!-- short -->

A learner changes their email, and half the app still shows the old one.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Half the app shows the old email {#read}
<!-- locator: Full text -->

A learner changes their email, and half the app still shows the old one. The email was stored more than once, so a change could disagree with itself

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
