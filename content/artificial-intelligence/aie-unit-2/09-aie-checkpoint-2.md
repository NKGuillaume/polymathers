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
  reference_answer: The fridge isn’t in the request.
  format: choice
  options:
  - text: Ask what’s on the list
    correct: true
  - text: Assume that there’s no allergy
    note: The cook said that there’s a list. It just wasn’t sent.
  - text: Leave out nuts, as that’s the usual one
    note: It may be milk. “Usual” is a guess.
- key: field-02
  concept: ai-instructions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A cook wants a two-column shopping list. Which instruction controls the layout?
  reference_answer: It names both columns. You could check that without knowing the recipe.
  format: choice
  options:
  - text: '“Two columns: ingredient, amount”'
    correct: true
  - text: “Prefer vegetables of the season”
    note: That’s about what’s on the list, not what it looks like.
  - text: “Make a list that’s easy to read”
    note: Everyone imagines something else.
- key: field-03
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An example maps “half a dozen” to 5 eggs. Which repair prevents teaching a counting error?
  reference_answer: It copies what you show it.
  format: choice
  options:
  - text: Change the 5 to a 6
    correct: true
  - text: Add a second example with the same 5
    note: Then it learns the mistake twice.
  - text: Add the rule “count carefully”
    note: The example still shows 5. And examples are strong.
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
  reference_answer: A number stands there without quotes.
  format: choice
  options:
  - text: '2'
    correct: true
  - text: '"two"'
    note: 'In quotes: that’s text.'
  - text: '"2"'
    note: The quotes make it text, too.
- key: field-06
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The source calls for teaspoons. The record lists tablespoons. What catches the error?
  reference_answer: Both are real units. Only the recipe knows which one is right here.
  format: choice
  options:
  - text: Compare the unit with the one in the recipe
    correct: true
  - text: Check that there’s a unit at all
    note: There is one. The wrong one.
  - text: Check that the unit is one that exists
    note: Tablespoons do exist.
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
  reference_answer: Test what your examples *don’t* show.
  format: choice
  options:
  - text: “A quarter cup of milk”
    correct: true
  - text: “Five cups of milk”
    note: Whole cups again. You’ve seen that it can do these.
  - text: “Two cups of oil”
    note: A new ingredient, but another whole number.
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

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct) brings the ideas of this unit together.
