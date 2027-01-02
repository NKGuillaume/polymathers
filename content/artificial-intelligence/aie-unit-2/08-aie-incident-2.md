---
slug: aie-incident-2
title: 'Incident: Perfect format, wrong date'
objectives:
- The value belongs to the wrong term
concepts:
- ai-fact-validation
exercises:
- key: case
  concept: ai-fact-validation
  kind: check
  format: steps
  dimension: analysis
  prompt: Front Desk saves a valid date that does not belong to the requested term.
  code:
  - Student requests fall
  - Saved Mar 6 for fall
  - Fall Oct 9, spring Mar 6
  - Schema accepted
  reference_answer: The stored value matches spring even though the user asked for fall.
  difficulty: 3
  solved:
  - The value belongs to the wrong term
  - Saved Mar 6 for fall
  - Compare term and date before saving. Switch to spring and verify that March now passes.
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - The value belongs to the wrong term
    wrong:
    - t: The record failed to parse
      note: The stored value matches spring even though the user asked for fall.
    reply: The stored value matches spring even though the user asked for fall.
  - kind: line
    ask: Which entry best separates the two explanations?
    isLog: true
    right: 2
    miss: Find the observation that directly tests the claim.
    reply: Saved Mar 6 for fall
  - kind: choice
    ask: What would you change and retest?
    right:
    - Compare term and date before saving. Switch to spring and verify that March now passes.
    wrong:
    - t: Change the display font and retry
      note: The stored value matches spring even though the user asked for fall.
    reply: The stored value matches spring even though the user asked for fall.
- key: retry-case
  concept: ai-fact-validation
  kind: check
  dimension: application
  difficulty: 2
  prompt: Which field distinguishes fall from spring?
  reference_answer: Formatting cannot resolve the term.
  format: choice
  options:
  - text: Semester
    correct: true
  - text: Text length
    note: Formatting cannot resolve the term.
  case_of: case
- key: evidence
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: How many of the two listed term dates match the saved date?
  reference_answer: March matches only spring.
  format: numeric
  answer: 1
  tolerance: 0
- key: challenge
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Both dates are valid strings. What input is needed to select the correct row?
  reference_answer: Semester determines which entry applies.
  format: choice
  options:
  - text: Requested term
    correct: true
  - text: Number of characters
    note: Semester determines which entry applies.
---

## Perfect format, wrong date {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## Perfect format, wrong date {#read}
<!-- locator: Full text -->

Front Desk saves a valid date that does not belong to the requested term.

- Student requests fall
- Saved Mar 6 for fall
- Fall Oct 9, spring Mar 6
- Schema accepted

**Finding.** The stored value matches spring even though the user asked for fall. Compare term and date before saving. Switch to spring and verify that March now passes.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
