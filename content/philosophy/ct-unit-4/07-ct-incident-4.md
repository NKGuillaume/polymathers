---
slug: ct-incident-4
title: 'Incident: An hour arguing over a photo'
objectives:
- Consider cropping the image
concepts:
- ct-disagreement
exercises:
- key: ct-argument-incident
  kind: check
  concept: ct-disagreement
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - One editor verifies the location.
  - Another is worried about a child’s privacy.
  - The staff agree the photo is genuine.
  - Checking the location again settles both objections.
  wrong: 3
  fix: They still need to decide whether to show the child.
  decoys:
  - Authenticity guarantees permission.
  reference_answer: The factual question was settled. Permission and potential harm require a separate judgment.
  replies:
  - piece: Authenticity guarantees permission.
    note: The factual question was settled. Permission and potential harm require a separate judgment.
- key: explain
  concept: ct-disagreement
  kind: check
  dimension: application
  difficulty: 2
  prompt: What undermines the draft?
  reference_answer: The factual question was settled. Permission and potential harm require a separate judgment.
  format: choice
  options:
  - text: A value question is still open
    correct: true
  - text: Nobody checked the location
    note: The factual question was settled. Permission and potential harm require a separate judgment.
- key: act
  concept: ct-disagreement
  kind: check
  dimension: application
  difficulty: 2
  prompt: What should the editor do next?
  reference_answer: The factual question was settled. Permission and potential harm require a separate judgment.
  format: choice
  options:
  - text: Consider cropping the image
    correct: true
  - text: Verify the same landmark again
    note: The factual question was settled. Permission and potential harm require a separate judgment.
- key: audit
  concept: ct-disagreement
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Which issue is factual?
  reference_answer: A timestamp addresses timing.
  format: choice
  options:
  - text: When was the photo taken?
    correct: true
  - text: Should readers see the face?
    note: A timestamp addresses timing.
- key: recheck
  concept: ct-disagreement
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Which clarification could reveal a verbal disagreement?
  reference_answer: People may use public to mean visible or freely reusable.
  format: choice
  options:
  - text: What does public mean here?
    correct: true
  - text: How many copies sold?
    note: People may use public to mean visible or freely reusable.
- key: next
  concept: ct-disagreement
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A dispute concerns whether showing names is justified. Which consideration matters beyond accurate spelling?
  reference_answer: Accuracy alone cannot decide whether disclosing a name is justified.
  format: choice
  options:
  - text: The consequences of disclosure
    correct: true
  - text: The chosen typeface
    note: Accuracy alone cannot decide whether disclosing a name is justified.
---

## An hour arguing over a photo {#inspect}
<!-- locator: Newsroom -->
<!-- short -->

Read the draft as an editor. Challenge one sentence before deciding what to do.

<!-- task: ct-argument-incident -->

<!-- task: explain -->

<!-- task: act -->

## An hour arguing over a photo {#read}
<!-- locator: Full text -->

One editor verifies the location. Another is worried about a child’s privacy. The staff agree the photo is genuine. Checking the location again settles both objections.

The factual question was settled. Permission and potential harm require a separate judgment. Consider cropping the image.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Thought experiments](https://plato.stanford.edu/entries/thought-experiment/)
