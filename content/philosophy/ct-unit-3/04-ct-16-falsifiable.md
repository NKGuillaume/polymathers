---
slug: ct-16-falsifiable
title: Claims that could be proven wrong
objectives:
- A coach says every outcome proves the routine works. What is missing?
concepts:
- ct-falsifiable
exercises:
- key: ct-recall
  concept: ct-falsifiable
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Ten orders arrive by noon” belong?
  typed: false
  text: Choose {{Testable}}.
  decoys:
  - Protected from failure
  reference_answer: “Ten orders arrive by noon” belongs under “Testable”. A testable claim rules out an observable
    outcome. Specify the measurement, time window and a result that counts against it in advance. Failed predictions
    may also reveal bad measurement.
  difficulty: 2
- key: ct-apply
  concept: ct-falsifiable
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Invisible luck explains anything”.
  typed: false
  text: Choose {{Protected from failure}}.
  decoys:
  - Testable
  reference_answer: “Invisible luck explains anything” belongs under “Protected from failure”. A testable claim
    rules out an observable outcome. Specify the measurement, time window and a result that counts against it in
    advance. Failed predictions may also reveal bad measurement.
  difficulty: 1
- key: ct-groups
  concept: ct-falsifiable
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Testable:
    - Every box weighs under 5 kg
    Protected from failure:
    - Every result is a hidden win
  reference_answer: “Every box weighs under 5 kg” belongs under “Testable”. “Every result is a hidden win” belongs
    under “Protected from failure”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-falsifiable
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - A forecast misses its deadline. The author quietly moves the date.
  - The original forecast passed.
  wrong: 1
  fix: Record the miss separately.
  decoys:
  - The next forecast must fail.
  replies:
  - piece: The next forecast must fail.
    note: Changing a deadline creates a new prediction and leaves the old result intact.
  reference_answer: Changing a deadline creates a new prediction and leaves the old result intact.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-falsifiable
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The inventor says the device brings luck.
  - A win means it worked and a loss means it prevented something worse.
  - That test can reveal whether it failed.
  wrong: 2
  fix: The inventor needs to specify a losing test.
  decoys:
  - Every outcome proves success.
  reference_answer: The explanation accepts every outcome, leaving no way for the proposed test to reject it.
  replies:
  - piece: Every outcome proves success.
    note: The explanation accepts every outcome, leaving no way for the proposed test to reject it.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-falsifiable
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Every possible result counts as a win.
  - A failure would be detected.
  wrong: 1
  fix: We need a way to recognize failure.
  decoys:
  - The test can never be mistaken.
  reference_answer: A test that permits no failure cannot detect one.
  replies:
  - piece: The test can never be mistaken.
    note: A test that permits no failure cannot detect one.
  stage: apply
- key: ct-contrast
  concept: ct-falsifiable
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Which observation refutes the claim that every badge scans on entry?
  options:
  - text: One verified rejected badge at entry
    correct: true
  - text: Several accepted badges
    note: A single genuine exception defeats a universal assertion.
  reference_answer: A single genuine exception defeats a universal assertion.
  difficulty: 3
- key: ct-transfer
  concept: ct-falsifiable
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A model claims 80% accuracy over 100 fixed trials. Can one wrong answer alone rule that out?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: The claim permits twenty errors. Compare the full set with its stated threshold.
  reference_answer: The claim permits twenty errors. Compare the full set with its stated threshold.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-falsifiable -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Claims that could be proven wrong {#idea}
<!-- locator: Rule -->
<!-- short -->

A testable claim rules out an observable outcome. Specify the measurement, time window and a result that counts against it in advance. Failed predictions may also reveal bad measurement.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Changing a deadline creates a new prediction and leaves the old result intact.

## Claims that could be proven wrong {#read}
<!-- locator: Full text -->

**A coach says every outcome proves the routine works. What is missing?** A possible failure result.

A testable claim rules out an observable outcome. Specify the measurement, time window and a result that counts against it in advance. Failed predictions may also reveal bad measurement.

- Always works → No failure defined → Cannot test
- Under ten minutes → Clock shows twelve → Prediction fails
- Clock faulty → Check timer → Repeat test

**What can we conclude?** A forecast misses its deadline. The author quietly moves the date. Record the miss separately. Changing a deadline creates a new prediction and leaves the old result intact.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Civic Online Reasoning](https://cor.inquirygroup.org/)
