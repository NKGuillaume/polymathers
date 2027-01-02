---
slug: pr-incident-4
title: 'Incident: Fails on every odd'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- mathematical-induction
exercises:
- key: case
  concept: mathematical-induction
  kind: check
  dimension: application
  format: steps
  reference_answer: The step skips the odd sizes, so the proof never reached them
  difficulty: 2
  prompt: A function is proven right for every size, and it fails on every odd one.
  code:
  - The proof claims every size
  - The step adds 2
  - Odd sizes are never reached
  - The function fails on every odd input
  solved:
  - The step skips the odd sizes, so the proof never reached them
  - The reading forces it
  - Evidence that the step reaches both even and odd sizes
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The step skips the odd sizes, so the proof never reached them
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The step skips the odd sizes, so the proof never reached them
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The step adds 2
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence that the step reaches both even and odd sizes
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence that the step reaches both even and odd sizes
- key: second-look
  concept: mathematical-induction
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
  concept: mathematical-induction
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
  concept: mathematical-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence that the step reaches both even and odd sizes"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence that the step reaches both even and odd sizes"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: mathematical-induction -->
<!-- short -->

A function is proven right for every size, and it fails on every odd one.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Fails on every odd {#read}
<!-- locator: Full text -->

A function is proven right for every size, and it fails on every odd one. The step skips the odd sizes, so the proof never reached them

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
