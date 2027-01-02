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
  reference_answer: The number is about the next word, not about the metal.
  format: choice
  options:
  - text: “Bronze” fits the sentence well
    correct: true
  - text: The object is made of bronze, most likely
    note: The model hasn’t seen the object. It continues a sentence.
  - text: 8 of 10 experts would say bronze
    note: No expert was asked.
- key: field-02
  concept: ai-grounding
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Five gallery descriptions repeat an artist’s birthplace. Which evidence could settle it independently?
  reference_answer: You need a source that doesn’t come from the model.
  format: choice
  options:
  - text: The entry in the museum’s own records
    correct: true
  - text: A sixth description from the same model
    note: Same model, same gaps.
  - text: The description that sounds most certain
    note: It can sound certain and be wrong.
- key: field-03
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Policy bans invented ownership histories. A charming story adds a former owner. What verdict follows?
  reference_answer: An invented owner can cause real trouble. One miss is enough.
  format: choice
  options:
  - text: Out, as the made-up owner breaks a must
    correct: true
  - text: In, as the story is charming enough
    note: Charm is nice to have. The rule is a must.
  - text: In, with a few points taken off
    note: A must has no discount.
- key: field-04
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An exhibit has audio tours for children but the evaluation uses adults only. What is missing?
  reference_answer: The test says nothing about a group that isn’t in it.
  format: choice
  options:
  - text: Questions that children would ask
    correct: true
  - text: More questions from the same adults
    note: That makes the score steadier, and the hole stays.
  - text: A stricter judge for the adults
    note: The children still aren’t in there.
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
  reference_answer: The winner moved with the place. So the place decides.
  format: choice
  options:
  - text: The place, whatever is in it
    correct: true
  - text: The facts, as one label has more
    note: Both have the same facts.
  - text: The artist, as he’s better known
    note: The artist moved to the other place, and lost.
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
  reference_answer: You want to know how it does with a vase it has never seen.
  format: choice
  options:
  - text: Keep all photos of one vase on one side
    correct: true
  - text: Put one photo of each vase on both sides
    note: Then it has seen every vase before the test.
  - text: Use only the sharpest photos in the test
    note: Sharp or not, a known vase isn’t new.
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

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) brings the ideas of this unit together.
