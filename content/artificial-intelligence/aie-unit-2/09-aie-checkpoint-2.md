---
slug: aie-checkpoint-2
title: 'Checkpoint: A recipe helper'
objectives:
- Prompts and output formats
concepts:
- prompt-and-context-design
- ai-instructions
- ai-few-shot
- ai-budget
- structured-model-output
- ai-fact-validation
- inference-speed-and-cost
exercises:
- key: field-01
  concept: prompt-and-context-design
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The cook refers to an allergy list on the fridge. The chat contains no image or list. What should happen?
  reference_answer: The request contains no evidence that the list is empty.
  format: choice
  options:
  - text: Ask for the relevant restrictions
    correct: true
  - text: Assume an empty allergy list
    note: The request contains no evidence that the list is empty.
- key: field-02
  concept: ai-instructions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A cook wants a two-column shopping list. Which instruction controls the layout?
  reference_answer: The first names the output fields.
  format: choice
  options:
  - text: Return ingredient and amount columns
    correct: true
  - text: Prefer seasonal vegetables
    note: The first names the output fields.
- key: field-03
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An example maps “half a dozen” to 5 eggs. Which repair prevents teaching a counting error?
  reference_answer: Six is the correct count for half a dozen.
  format: choice
  options:
  - text: Change the label to 6
    correct: true
  - text: Repeat it with different eggs
    note: Six is the correct count for half a dozen.
- key: field-04
  concept: ai-budget
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A 900-token shared window reserves 250 for the response and 150 for rules. How many tokens remain for
    recipes?
  reference_answer: Subtract both reservations from 900.
  format: numeric
  answer: 500
  tolerance: 0
- key: field-05
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The quantity field must be numeric. Which entry has the correct type?
  reference_answer: A word is text even when it describes a number.
  format: choice
  options:
  - text: The number 2
    correct: true
  - text: The string “two”
    note: A word is text even when it describes a number.
- key: field-06
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The source calls for teaspoons. The record lists tablespoons. What catches the error?
  reference_answer: Both unit names can be valid strings.
  format: choice
  options:
  - text: Compare units against the recipe
    correct: true
  - text: Check that both fields exist
    note: Both unit names can be valid strings.
- key: field-07
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A cooking timer assistant needs 2 seconds to begin and another 6 to finish. Total seconds?
  reference_answer: The two consecutive delays add.
  format: numeric
  answer: 8
  tolerance: 0
- key: field-08
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A converter has only whole-cup examples. Which test probes fractional handling?
  reference_answer: A fraction exercises behavior absent from the examples.
  format: choice
  options:
  - text: A quarter cup
    correct: true
  - text: Another five cups
    note: A fraction exercises behavior absent from the examples.
- key: field-09
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Of 25 ingredient rows, 7 omit the required name. The rest validate. How many pass?
  reference_answer: Subtract the incomplete rows.
  format: numeric
  answer: 18
  tolerance: 0
- key: field-10
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A recipe doubles from two to four servings. An ingredient originally needs 150 grams. What quantity in
    grams should the checker expect?
  reference_answer: Doubling the servings doubles this ingredient.
  format: numeric
  answer: 300
  tolerance: 0
---

## A recipe helper {#brief}
<!-- locator: Field test -->
<!-- short -->

Apply what you learned about prompts and output formats in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## A recipe helper {#read}
<!-- locator: Full text -->

Apply what you learned about prompts and output formats in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/structured-outputs)
