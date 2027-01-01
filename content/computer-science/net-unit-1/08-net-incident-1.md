---
slug: net-incident-1
title: "Incident: Half still reach the old server"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- net-dns-cache
exercises:
- key: case
  concept: net-dns-cache
  kind: check
  dimension: application
  format: steps
  reference_answer: "Cached answers are reused until they expire, so half the visitors still have the old address"
  difficulty: 2
  prompt: "The site moved to a new server. Half the visitors still reach the old one."
  code:
  - The record was changed
  - Half the visitors hold a cached answer
  - Their cache has not expired
  - They reach the old server
  solved:
  - "Cached answers are reused until they expire, so half the visitors still have the old address"
  - The reading forces it
  - "Evidence every visitor looked the name up fresh"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "Cached answers are reused until they expire, so half the visitors still have the old address"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "Cached answers are reused until they expire, so half the visitors still have the old address"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "Half the visitors hold a cached answer"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence every visitor looked the name up fresh"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence every visitor looked the name up fresh"
- key: second-look
  concept: net-dns-cache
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
  concept: net-dns-cache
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
  concept: net-dns-cache
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence every visitor looked the name up fresh"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence every visitor looked the name up fresh"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: net-dns-cache -->
<!-- short -->

The site moved to a new server. Half the visitors still reach the old one.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Half still reach the old server {#read}
<!-- locator: Full text -->

The site moved to a new server. Half the visitors still reach the old one. Cached answers are reused until they expire, so half the visitors still have the old address

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
