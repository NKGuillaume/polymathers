---
slug: ct-incident-2
title: 'Incident: A collapse on the front page'
objectives:
- Show a zero-based comparison
concepts:
- ct-axes
exercises:
- key: ct-argument-incident
  kind: check
  concept: ct-axes
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The vertical axis begins at 96.
  - The score moved from 99 to 97.
  - The school lost two thirds of its score.
  - The maximum possible score is 100.
  wrong: 2
  fix: The school lost two points.
  decoys:
  - The school lost 66 points.
  reference_answer: The visible heights are three and one, but both sit on top of 96 points.
  replies:
  - piece: The school lost 66 points.
    note: The visible heights are three and one, but both sit on top of 96 points.
- key: explain
  concept: ct-axes
  kind: check
  dimension: application
  difficulty: 2
  prompt: What undermines the draft?
  reference_answer: The visible heights are three and one, but both sit on top of 96 points.
  format: choice
  options:
  - text: The scale magnifies the fall
    correct: true
  - text: The scores use different units
    note: The visible heights are three and one, but both sit on top of 96 points.
- key: act
  concept: ct-axes
  kind: check
  dimension: application
  difficulty: 2
  prompt: What should the editor do next?
  reference_answer: The visible heights are three and one, but both sit on top of 96 points.
  format: choice
  options:
  - text: Show a zero-based comparison
    correct: true
  - text: Remove the tick labels
    note: The visible heights are three and one, but both sit on top of 96 points.
- key: audit
  concept: ct-axes
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A display starts at 80. How tall is the bar for 87 above that baseline?
  reference_answer: Subtract the starting value.
  format: choice
  options:
  - text: '7'
    correct: true
  - text: '87'
    note: Subtract the starting value.
- key: recheck
  concept: ct-axes
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Which view preserves detail without hiding the size of the change?
  reference_answer: Readers need the scale and the original values.
  format: choice
  options:
  - text: Labeled inset beside the full range
    correct: true
  - text: A cropped image without units
    note: Readers need the scale and the original values.
- key: next
  concept: ct-axes
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A baseline rises from zero to 90 beneath unchanged values. Which comparison stays valid?
  reference_answer: A common offset cancels in differences.
  format: choice
  options:
  - text: The difference of printed values
    correct: true
  - text: The ratio of visible heights
    note: A common offset cancels in differences.
---

## A collapse on the front page {#inspect}
<!-- locator: Newsroom -->
<!-- short -->

Read the draft as an editor. Challenge one sentence before deciding what to do.

<!-- task: ct-argument-incident -->

<!-- task: explain -->

<!-- task: act -->

## A collapse on the front page {#read}
<!-- locator: Full text -->

The vertical axis begins at 96. The score moved from 99 to 97. The school lost two thirds of its score. The maximum possible score is 100.

The visible heights are three and one, but both sit on top of 96 points. Show a zero-based comparison.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fallacies](https://plato.stanford.edu/entries/fallacies/)
