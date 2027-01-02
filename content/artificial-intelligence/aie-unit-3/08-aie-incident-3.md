---
slug: aie-incident-3
title: 'Incident: A citation from the wrong year'
objectives:
- The wrong version reached the model
concepts:
- retrieval-augmented-generation
exercises:
- key: case
  concept: retrieval-augmented-generation
  kind: check
  format: steps
  dimension: analysis
  prompt: The assistant cites an authentic page but gives a deadline from last year.
  code:
  - Request for 2027
  - Current page indexed
  - Answer matches the excerpt
  - Only 2026 sent to the model
  reference_answer: The supplied page already contained the old answer. Check the retrieval path first.
  difficulty: 3
  solved:
  - The wrong version reached the model
  - Only 2026 sent to the model
  - Filter by effective year. Replay with the current passage and inspect generation if the old date persists.
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - The wrong version reached the model
    wrong:
    - t: The model changed the supplied date
      note: The supplied page already contained the old answer. Check the retrieval path first.
    reply: The supplied page already contained the old answer. Check the retrieval path first.
  - kind: line
    ask: Which entry best separates the two explanations?
    isLog: true
    right: 4
    miss: Find the observation that directly tests the claim.
    reply: Only 2026 sent to the model
  - kind: choice
    ask: What would you change and retest?
    right:
    - Filter by effective year. Replay with the current passage and inspect generation if the old date persists.
    wrong:
    - t: Require two links to the same archive
      note: The supplied page already contained the old answer. Check the retrieval path first.
    reply: The supplied page already contained the old answer. Check the retrieval path first.
- key: retry-case
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  difficulty: 2
  prompt: An archive has a valid link. Which attribute still needs checking?
  reference_answer: Archived information can be authentic but outdated.
  format: choice
  options:
  - text: Effective year
    correct: true
  - text: Color of the link
    note: Archived information can be authentic but outdated.
  case_of: case
- key: evidence
  concept: retrieval-augmented-generation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Of 7 hits, 6 are archived. How many remain after excluding them?
  reference_answer: Only one hit survives the date filter.
  format: numeric
  answer: 1
  tolerance: 0
- key: challenge
  concept: retrieval-augmented-generation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A notice has no effective year. What should the assistant do before using it as current?
  reference_answer: An undated copy may be obsolete.
  format: choice
  options:
  - text: Verify its period
    correct: true
  - text: Assume it applies indefinitely
    note: An undated copy may be obsolete.
---

## A citation from the wrong year {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## A citation from the wrong year {#read}
<!-- locator: Full text -->

The assistant cites an authentic page but gives a deadline from last year.

- Request for 2027
- Current page indexed
- Answer matches the excerpt
- Only 2026 sent to the model

**Finding.** The supplied page already contained the old answer. Check the retrieval path first. Filter by effective year. Replay with the current passage and inspect generation if the old date persists.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/retrieval)
