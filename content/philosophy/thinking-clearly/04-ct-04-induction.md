---
slug: ct-04-induction
title: Deduction and induction
objectives:
- Nine buses ran late. Must the tenth be late?
concepts:
- induction
exercises:
- key: ct-recall
  concept: induction
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “No pets enter so this pet stays out” belong?
  typed: false
  text: Choose {{Deduction}}.
  decoys:
  - Induction
  reference_answer: “No pets enter so this pet stays out” belongs under “Deduction”. Deduction claims necessity.
    Induction uses a sample to estimate what is likely. A larger representative sample can improve a forecast without
    guaranteeing the next case.
  difficulty: 2
- key: ct-apply
  concept: induction
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Last three sold so expect a sale”.
  typed: false
  text: Choose {{Induction}}.
  decoys:
  - Deduction
  reference_answer: “Last three sold so expect a sale” belongs under “Induction”. Deduction claims necessity. Induction
    uses a sample to estimate what is likely. A larger representative sample can improve a forecast without guaranteeing
    the next case.
  difficulty: 1
- key: ct-groups
  concept: induction
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Deduction:
    - All red cards lose so this red loses
    Induction:
    - Most rides were fast so expect speed
  reference_answer: “All red cards lose so this red loses” belongs under “Deduction”. “Most rides were fast so expect
    speed” belongs under “Induction”.
  difficulty: 2
- key: ct-argument-practice
  concept: induction
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - All 12 sampled bolts fit.
  - Every bolt must fit.
  wrong: 1
  fix: All sampled bolts fit.
  decoys:
  - The next bolt must fit.
  replies:
  - piece: The next bolt must fit.
    note: The untested bolts might differ from the sample.
  reference_answer: The untested bolts might differ from the sample.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: induction
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Our last five shipments arrived early.
  - The next one is certain to arrive early.
  - It uses the same carrier.
  wrong: 1
  fix: An early arrival looks plausible.
  decoys:
  - The next parcel cannot be delayed.
  reference_answer: Past deliveries support a prediction only if conditions remain comparable.
  replies:
  - piece: The next parcel cannot be delayed.
    note: Past deliveries support a prediction only if conditions remain comparable.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: induction
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Tomorrow is guaranteed sunny.
  - The last two days were sunny.
  wrong: 0
  fix: Tomorrow might be sunny.
  decoys:
  - Tomorrow must be rainy.
  reference_answer: Yesterday cannot guarantee the next observation.
  replies:
  - piece: Tomorrow must be rainy.
    note: Yesterday cannot guarantee the next observation.
  stage: apply
- key: ct-contrast
  concept: induction
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Which change most strengthens a citywide estimate?
  options:
  - text: Sample across neighborhoods
    correct: true
  - text: Ask more people on one street
    note: A broad sample addresses missing parts of the city.
  reference_answer: A broad sample addresses missing parts of the city.
  difficulty: 3
- key: ct-transfer
  concept: induction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: All files in folder X are encrypted. A new file is somewhere on the disk. Is encryption guaranteed by
    that rule?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: The premise covers only files inside X. Locate the file first.
  reference_answer: The premise covers only files inside X. Locate the file first.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: induction -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Deduction and induction {#idea}
<!-- locator: Rule -->
<!-- short -->

Deduction claims necessity. Induction uses a sample to estimate what is likely. A larger representative sample can improve a forecast without guaranteeing the next case.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
The untested bolts might differ from the sample.

## Deduction and induction {#read}
<!-- locator: Full text -->

**Nine buses ran late. Must the tenth be late?** No.

Deduction claims necessity. Induction uses a sample to estimate what is likely. A larger representative sample can improve a forecast without guaranteeing the next case.

- One late bus → Little history → Weak forecast
- Many similar days → Stable pattern → Better forecast
- Road reopens → Conditions change → Check again

**What can we conclude?** All 12 sampled bolts fit. All sampled bolts fit. The untested bolts might differ from the sample.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Validity and soundness](https://iep.utm.edu/val-snd/)
