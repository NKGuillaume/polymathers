---
slug: hcw-incident-3
title: 'Incident: Ten times slower'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- hcw-locality
exercises:
- key: case
  concept: hcw-locality
  kind: check
  dimension: application
  format: steps
  reference_answer: Jumping around misses the cache, so the same work takes far longer
  difficulty: 2
  prompt: Someone swaps two loops, and the score screen takes ten times longer to draw.
  code:
  - The work is the same
  - The access order changed
  - The new order jumps around
  - The cache misses on almost every read
  solved:
  - Jumping around misses the cache, so the same work takes far longer
  - The reading forces it
  - Evidence the new order still walks neighboring pixels
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - Jumping around misses the cache, so the same work takes far longer
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: Jumping around misses the cache, so the same work takes far longer
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The access order changed
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the new order still walks neighboring pixels
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the new order still walks neighboring pixels
- key: second-look
  concept: hcw-locality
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
  concept: hcw-locality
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
  concept: hcw-locality
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the new order still walks neighboring pixels"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the new order still walks neighboring pixels"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: hcw-locality -->
<!-- short -->

Someone swaps two loops, and the score screen takes ten times longer to draw.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Ten times slower {#read}
<!-- locator: Full text -->

Someone swaps two loops, and the score screen takes ten times longer to draw. Jumping around misses the cache, so the same work takes far longer

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
