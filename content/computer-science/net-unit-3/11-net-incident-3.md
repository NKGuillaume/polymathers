---
slug: net-incident-3
title: "Incident: Some visitors still see the typo"
objectives:
- What claim fits the failure?
- What would overturn the diagnosis?
concepts:
- net-http-cache
exercises:
- key: case
  concept: net-http-cache
  kind: check
  dimension: application
  format: steps
  reference_answer: "A cached response is reused until it is stale, so some visitors still hold the old page"
  difficulty: 2
  prompt: "You fixed a typo an hour ago, and some visitors still see it."
  code:
  - The page was fixed
  - Some visitors hold a cached copy
  - Their copy is still fresh
  - They see the typo
  solved:
  - "A cached response is reused until it is stale, so some visitors still hold the old page"
  - The reading forces it
  - "Evidence every visitor fetched the page fresh"
  parts:
  - kind: choice
    ask: Which claim fits the failure?
    right:
    - "A cached response is reused until it is stale, so some visitors still hold the old page"
    wrong:
    - t: A rounding error
      note: Rounding does not create this failure.
    reply: "A cached response is reused until it is stale, so some visitors still hold the old page"
  - kind: line
    isLog: true
    ask: Which reading shows the cause?
    right: 2
    miss: Look for the reading that forces the diagnosis.
    reply: "Some visitors hold a cached copy"
  - kind: choice
    ask: What would overturn the diagnosis?
    right:
    - "Evidence every visitor fetched the page fresh"
    wrong:
    - t: A prettier chart of the same data
      note: A chart does not remove the cause.
    reply: "Evidence every visitor fetched the page fresh"
- key: second-look
  concept: net-http-cache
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
  concept: net-http-cache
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
  concept: net-http-cache
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Which response tests the diagnosis?"
  options:
  - text: "Evidence every visitor fetched the page fresh"
    correct: true
  - text: "Reprint the same log in a new font"
    note: A font does not remove the cause.
  reference_answer: "Evidence every visitor fetched the page fresh"
  difficulty: 2
---

## Investigate {#report}
<!-- locator: Investigate -->
<!-- concept: net-http-cache -->
<!-- short -->

You fixed a typo an hour ago, and some visitors still see it.

Choose a diagnosis, point to the evidence, and decide what would make you change your mind.

<!-- task: case -->

### Check the diagnosis
Name the reading that forces the claim, then name the result that would overturn it.

## Some visitors still see the typo {#read}
<!-- locator: Full text -->

You fixed a typo an hour ago, and some visitors still see it. A cached response is reused until it is stale, so some visitors still hold the old page

## Go deeper {#go-deeper}
<!-- locator: Sources -->

What measurement, taken later, would show the diagnosis was wrong?
