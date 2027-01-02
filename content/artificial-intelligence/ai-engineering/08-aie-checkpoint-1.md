---
slug: aie-checkpoint-1
title: 'Checkpoint: A museum guide'
objectives:
- Model answers and how to test them
concepts:
- token-sampling
- ai-grounding
- evaluating-open-answers
- own-evaluation-sets
- comparable-scores
- ai-as-judge
exercises:
- key: field-01
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A label generator assigns 0.8 to “bronze”. What does that score rank?
  reference_answer: An output distribution describes continuations.
  format: choice
  options:
  - text: Likely next text
    correct: true
  - text: Authenticity of the metal
    note: An output distribution describes continuations.
- key: field-02
  concept: ai-grounding
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Five gallery descriptions repeat an artist’s birthplace. Which evidence could settle it independently?
  reference_answer: Independent evidence breaks the cycle of repetition.
  format: choice
  options:
  - text: A verified collection record
    correct: true
  - text: A sixth generated description
    note: Independent evidence breaks the cycle of repetition.
- key: field-03
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Policy bans invented ownership histories. A charming story adds a former owner. What verdict follows?
  reference_answer: The ownership rule is mandatory.
  format: choice
  options:
  - text: Reject the story
    correct: true
  - text: Offset the invention with style points
    note: The ownership rule is mandatory.
- key: field-04
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An exhibit has audio tours for children but the evaluation uses adults only. What is missing?
  reference_answer: The intended audience must be represented.
  format: choice
  options:
  - text: Child audience cases
    correct: true
  - text: Longer adult comments
    note: The intended audience must be represented.
- key: field-05
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A gallery pilot passes 15 of 20 questions. What percent pass?
  reference_answer: 15 / 20 × 100 = 75.
  format: numeric
  answer: 75
  tolerance: 0
- key: field-06
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Two labels are tied on facts. A judge keeps choosing the second slot after a swap. What varies with the
    choice?
  reference_answer: The winning content changes while the position stays fixed.
  format: choice
  options:
  - text: Presentation position
    correct: true
  - text: Artist identity
    note: The winning content changes while the position stays fixed.
- key: field-07
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: In 50 generated labels, 32 start with a year. How many start another way?
  reference_answer: 50 minus 32 leaves 18.
  format: numeric
  answer: 18
  tolerance: 0
- key: field-08
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Two photos show opposite sides of one vase. How can the test measure recognition of unfamiliar objects?
  reference_answer: The aim is an unseen object, not another view.
  format: choice
  options:
  - text: Keep both views in the same split
    correct: true
  - text: Put one side in each split
    note: The aim is an unseen object, not another view.
- key: field-09
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: One corrected result in a group of 25 changes the success rate by how many percentage points?
  reference_answer: A single result weighs 100 / 25 points.
  format: numeric
  answer: 4
  tolerance: 0
- key: field-10
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A curator and grader agree on 18 of 24 cases. What is their percent agreement?
  reference_answer: Three quarters agree. Agreement alone does not establish truth.
  format: numeric
  answer: 75
  tolerance: 0
---

## A museum guide {#brief}
<!-- locator: Field test -->
<!-- short -->

Apply what you learned about model answers and how to test them in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## A museum guide {#read}
<!-- locator: Full text -->

Apply what you learned about model answers and how to test them in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
