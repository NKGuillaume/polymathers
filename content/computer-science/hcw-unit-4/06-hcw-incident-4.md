---
slug: hcw-incident-4
title: 'Incident: The score shows garbage'
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- hcw-pointers
exercises:
- key: case
  concept: hcw-pointers
  kind: check
  dimension: application
  format: steps
  reference_answer: The pointer was followed after its block was freed, so the read is garbage
  difficulty: 2
  prompt: After a level ends, the score shows garbage.
  code:
  - The score lived in a block
  - The level end freed the block
  - The pointer was still followed
  - The read was whatever is there now
  solved:
  - The pointer was followed after its block was freed, so the read is garbage
  - The reading forces it
  - Evidence the block was still live when the score was read
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - The pointer was followed after its block was freed, so the read is garbage
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: The pointer was followed after its block was freed, so the read is garbage
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: The level end freed the block
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - Evidence the block was still live when the score was read
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: Evidence the block was still live when the score was read
- key: second-look
  concept: hcw-pointers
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
  concept: hcw-pointers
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
  concept: hcw-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence the block was still live when the score was read"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence the block was still live when the score was read"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: hcw-pointers -->
<!-- short -->

After a level ends, the score shows garbage.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## The score shows garbage {#read}
<!-- locator: Full text -->

After a level ends, the score shows garbage. The pointer was followed after its block was freed, so the read is garbage

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
