---
slug: ct-22-calibration
title: Confidence as a number
objectives:
- Ten predictions each had 70% confidence. How many successes would match that confidence exactly?
concepts:
- ct-calibration
exercises:
- key: ct-recall
  concept: ct-calibration
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “90% stated and 70% correct” belong?
  typed: false
  text: Choose {{Overconfident in this batch}}.
  decoys:
  - Underconfident in this batch
  reference_answer: “90% stated and 70% correct” belongs under “Overconfident in this batch”. Calibration compares
    stated confidence with observed frequency across similar forecasts. A single wrong forecast does not settle
    calibration. Look for a persistent gap over many cases.
  difficulty: 2
- key: ct-apply
  concept: ct-calibration
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “50% stated and 80% correct”.
  typed: false
  text: Choose {{Underconfident in this batch}}.
  decoys:
  - Overconfident in this batch
  reference_answer: “50% stated and 80% correct” belongs under “Underconfident in this batch”. Calibration compares
    stated confidence with observed frequency across similar forecasts. A single wrong forecast does not settle
    calibration. Look for a persistent gap over many cases.
  difficulty: 1
- key: ct-groups
  concept: ct-calibration
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Overconfident in this batch:
    - 80% stated and 60% correct
    Underconfident in this batch:
    - 40% stated and 60% correct
  reference_answer: “80% stated and 60% correct” belongs under “Overconfident in this batch”. “40% stated and 60%
    correct” belongs under “Underconfident in this batch”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-calibration
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - One event forecast at 90% did not happen.
  - The forecaster is never reliable.
  wrong: 1
  fix: Review comparable forecasts.
  decoys:
  - The probability was zero.
  replies:
  - piece: The probability was zero.
    note: Even a calibrated 90% forecast sometimes misses.
  reference_answer: Even a calibrated 90% forecast sometimes misses.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-calibration
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Our 60% forecasts are perfectly calibrated.
  - We made 100 such forecasts.
  - Only 30 came true.
  wrong: 0
  fix: This batch shows overconfidence.
  decoys:
  - The forecasts were too cautious.
  reference_answer: The observed rate falls thirty points below the forecast rate.
  replies:
  - piece: The forecasts were too cautious.
    note: The observed rate falls thirty points below the forecast rate.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-calibration
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - The group was underconfident.
  - They predicted 90% and achieved 60%.
  wrong: 0
  fix: They were overconfident.
  decoys:
  - Their estimates matched perfectly.
  reference_answer: Compare the estimate with the observed frequency.
  replies:
  - piece: Their estimates matched perfectly.
    note: Compare the estimate with the observed frequency.
  stage: apply
- key: ct-contrast
  concept: ct-calibration
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Of 50 forecasts at 60%, 20 succeed. Which way does this batch lean?
  options:
  - text: Overconfident
    correct: true
  - text: Underconfident
    note: The observed frequency is 40%, below the stated 60%.
  reference_answer: The observed frequency is 40%, below the stated 60%.
  difficulty: 3
- key: ct-transfer
  concept: ct-calibration
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A colleague is 80% sure on easy cases and 40% sure on difficult ones. How should you check calibration?
  options:
  - text: Compare outcomes in separate confidence groups
    correct: true
  - text: Check only the combined success total
    note: Opposite errors can cancel when groups are combined.
  reference_answer: Opposite errors can cancel when groups are combined.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-calibration -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Confidence as a number {#idea}
<!-- locator: Rule -->
<!-- short -->

Calibration compares stated confidence with observed frequency across similar forecasts. A single wrong forecast does not settle calibration. Look for a persistent gap over many cases.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Even a calibrated 90% forecast sometimes misses.

## Confidence as a number {#read}
<!-- locator: Full text -->

**Ten predictions each had 70% confidence. How many successes would match that confidence exactly?** Seven.

Calibration compares stated confidence with observed frequency across similar forecasts. A single wrong forecast does not settle calibration. Look for a persistent gap over many cases.

- Ten forecasts → Seven right → Matches 70%
- Ten forecasts → Four right → Overconfident here
- Ten forecasts → Nine right → Underconfident here

**What can we conclude?** One event forecast at 90% did not happen. Review comparable forecasts. Even a calibrated 90% forecast sometimes misses.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Thought experiments](https://plato.stanford.edu/entries/thought-experiment/)
