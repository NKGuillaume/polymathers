---
slug: aie-incident-1
title: 'Incident: Popular but less accurate'
objectives:
- Date accuracy fell on a fixed set
concepts:
- evaluating-open-answers
exercises:
- key: case
  concept: evaluating-open-answers
  kind: check
  format: steps
  dimension: analysis
  prompt: Students like the new Front Desk. Its benchmark fell. Find the regression before choosing a version.
  code:
  - Satisfaction 70% to 94%
  - Same 50 cases, same labels
  - Correct dates 49 to 41
  - Median response time unchanged
  reference_answer: The same cases lost eight correct dates. Preference measures a different outcome.
  difficulty: 3
  solved:
  - Date accuracy fell on a fixed set
  - Correct dates 49 to 41
  - Compare the eight net lost successes by term and replay with current notices. If dates still fail, inspect generation.
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - Date accuracy fell on a fixed set
    wrong:
    - t: The survey proves correctness
      note: The same cases lost eight correct dates. Preference measures a different outcome.
    reply: The same cases lost eight correct dates. Preference measures a different outcome.
  - kind: line
    ask: Which entry best separates the two explanations?
    isLog: true
    right: 3
    miss: Find the observation that directly tests the claim.
    reply: Correct dates 49 to 41
  - kind: choice
    ask: What would you change and retest?
    right:
    - Compare the eight net lost successes by term and replay with current notices. If dates still fail, inspect
      generation.
    wrong:
    - t: Use satisfaction as the sole release gate
      note: The same cases lost eight correct dates. Preference measures a different outcome.
    reply: The same cases lost eight correct dates. Preference measures a different outcome.
- key: retry-case
  concept: evaluating-open-answers
  kind: check
  dimension: application
  difficulty: 2
  prompt: Which metric tests factual quality directly?
  reference_answer: Satisfaction and factual accuracy measure different things.
  format: choice
  options:
  - text: Correct dates on labeled questions
    correct: true
  - text: Thumbs up on the greeting
    note: Satisfaction and factual accuracy measure different things.
  case_of: case
- key: evidence
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: How many percentage points did date accuracy fall?
  reference_answer: Eight out of fifty is sixteen percentage points.
  format: numeric
  answer: 16
  tolerance: 0
- key: challenge
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A revised assistant gains 20 likes but fails one required privacy test. Which result blocks release?
  reference_answer: A hard requirement is enforced before preferences.
  format: choice
  options:
  - text: The privacy failure
    correct: true
  - text: The net gain in likes
    note: A hard requirement is enforced before preferences.
---

## Popular but less accurate {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## Popular but less accurate {#read}
<!-- locator: Full text -->

Students like the new Front Desk. Its benchmark fell. Find the regression before choosing a version.

- Satisfaction 70% to 94%
- Same 50 cases, same labels
- Correct dates 49 to 41
- Median response time unchanged

**Finding.** The same cases lost eight correct dates. Preference measures a different outcome. Compare the eight net lost successes by term and replay with current notices. If dates still fail, inspect generation.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
