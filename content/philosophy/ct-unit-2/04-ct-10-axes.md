---
slug: ct-10-axes
title: Misleading graphs
objectives:
- A score falls from 98 to 96 on a chart starting at 95. How many points were lost?
concepts:
- ct-axes
exercises:
- key: ct-recall
  concept: ct-axes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Taller plot” belong?
  typed: false
  text: Choose {{Changes appearance}}.
  decoys:
  - Changes data
  reference_answer: “Taller plot” belongs under “Changes appearance”. An axis sets the visual baseline. Subtract
    the actual values first. Compare bar lengths from zero when length represents magnitude. A close-up can help
    show small changes if labeled clearly.
  difficulty: 2
- key: ct-apply
  concept: ct-axes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Include another week”.
  typed: false
  text: Choose {{Changes data}}.
  decoys:
  - Changes appearance
  reference_answer: “Include another week” belongs under “Changes data”. An axis sets the visual baseline. Subtract
    the actual values first. Compare bar lengths from zero when length represents magnitude. A close-up can help
    show small changes if labeled clearly.
  difficulty: 1
- key: ct-groups
  concept: ct-axes
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Changes appearance:
    - Narrower vertical range
    Changes data:
    - Correct a mistaken count
  reference_answer: “Narrower vertical range” belongs under “Changes appearance”. “Correct a mistaken count” belongs
    under “Changes data”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-axes
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - Bar lengths shrink from 3 to 1 above a baseline of 90.
  - The total fell by two thirds.
  wrong: 1
  fix: Values fell from 93 to 91.
  decoys:
  - The total fell to one.
  replies:
  - piece: The total fell to one.
    note: The baseline contributes 90 to both actual readings.
  reference_answer: The baseline contributes 90 to both actual readings.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-axes
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The display starts at 40.
  - Attendance fell from 50 to 45.
  - Half our audience disappeared.
  wrong: 2
  fix: Attendance fell by 10%.
  decoys:
  - Attendance fell by 50 people.
  reference_answer: The plotted heights halve but the actual loss is five out of fifty.
  replies:
  - piece: Attendance fell by 50 people.
    note: The plotted heights halve but the actual loss is five out of fifty.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-axes
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Scores fell from 11 to 10.
  - The loss was ten points.
  wrong: 1
  fix: The loss was one point.
  decoys:
  - The score halved.
  reference_answer: Subtract the endpoint from the starting score.
  replies:
  - piece: The score halved.
    note: Subtract the endpoint from the starting score.
  stage: apply
- key: ct-contrast
  concept: ct-axes
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A rate rises from 20% to 25%. What is the relative increase?
  options:
  - text: 25%
    correct: true
  - text: 5%
    note: Divide the five-point gain by the original 20.
  reference_answer: Divide the five-point gain by the original 20.
  difficulty: 3
- key: ct-transfer
  concept: ct-axes
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A chart uses equally spaced marks for January, February and December. Which feature is distorted?
  options:
  - text: Rate of change over time
    correct: true
  - text: The printed totals
    note: A ten-month gap occupies the same width as one month.
  reference_answer: A ten-month gap occupies the same width as one month.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-axes -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Misleading graphs {#idea}
<!-- locator: Rule -->
<!-- short -->

An axis sets the visual baseline. Subtract the actual values first. Compare bar lengths from zero when length represents magnitude. A close-up can help show small changes if labeled clearly.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
The baseline contributes 90 to both actual readings.

## Misleading graphs {#read}
<!-- locator: Full text -->

**A score falls from 98 to 96 on a chart starting at 95. How many points were lost?** 2.

An axis sets the visual baseline. Subtract the actual values first. Compare bar lengths from zero when length represents magnitude. A close-up can help show small changes if labeled clearly.

- Start at 95 → Lengths 3 and 1 → Looks steep
- Start at 0 → Lengths 98 and 96 → Looks slight
- Read labels → 98 minus 96 → Same 2 points

**What can we conclude?** Bar lengths shrink from 3 to 1 above a baseline of 90. Values fell from 93 to 91. The baseline contributes 90 to both actual readings.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Fallacies](https://plato.stanford.edu/entries/fallacies/)
