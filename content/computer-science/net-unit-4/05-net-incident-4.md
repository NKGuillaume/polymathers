---
slug: net-incident-4
title: "Incident: A security warning at midnight"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- net-certs
exercises:
- key: case
  concept: net-certs
  kind: check
  dimension: application
  format: steps
  reference_answer: "The certificate expired, so the name is no longer signed by someone visitors trust"
  difficulty: 2
  prompt: "At midnight, every visitor gets a security warning."
  code:
  - The warning is about trust
  - The certificate expired at midnight
  - The signer is no longer accepted
  - Every visitor is warned
  solved:
  - "The certificate expired, so the name is no longer signed by someone visitors trust"
  - The reading forces it
  - "Evidence the certificate is still inside its dates"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "The certificate expired, so the name is no longer signed by someone visitors trust"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "The certificate expired, so the name is no longer signed by someone visitors trust"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "The certificate expired at midnight"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence the certificate is still inside its dates"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence the certificate is still inside its dates"
- key: second-look
  concept: net-certs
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
  concept: net-certs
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
  concept: net-certs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the certificate is still inside its dates"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the certificate is still inside its dates"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: net-certs -->
<!-- short -->

At midnight, every visitor gets a security warning.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## A security warning at midnight {#read}
<!-- locator: Full text -->

At midnight, every visitor gets a security warning. The certificate expired, so the name is no longer signed by someone visitors trust

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
