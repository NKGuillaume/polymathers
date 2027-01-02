---
slug: ct-03-map
title: Mapping an argument
objectives:
- A roof leaks and rain is forecast, so move the paintings. Which detail makes the forecast matter?
concepts:
- ct-map
exercises:
- key: ct-recall
  concept: ct-map
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Queue reached 90” belong?
  typed: false
  text: Choose {{Evidence}}.
  decoys:
  - Action
  reference_answer: “Queue reached 90” belongs under “Evidence”. Map the evidence, the claim it supports and the
    action it might justify. Remove a reason and check whether the remaining reason still works alone.
  difficulty: 2
- key: ct-apply
  concept: ct-map
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Extend opening”.
  typed: false
  text: Choose {{Action}}.
  decoys:
  - Evidence
  reference_answer: “Extend opening” belongs under “Action”. Map the evidence, the claim it supports and the action
    it might justify. Remove a reason and check whether the remaining reason still works alone.
  difficulty: 1
- key: ct-groups
  concept: ct-map
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Evidence:
    - Logs show delays
    Action:
    - Add a clerk
  reference_answer: “Logs show delays” belongs under “Evidence”. “Add a clerk” belongs under “Action”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-map
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - Cancel every release.
  - A test failed on an old device.
  wrong: 0
  fix: Check affected devices.
  decoys:
  - All devices are broken.
  replies:
  - piece: All devices are broken.
    note: The report supports investigating scope. A general release decision needs evidence of impact.
  reference_answer: The report supports investigating scope. A general release decision needs evidence of impact.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-map
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The new schedule eliminates all conflicts.
  - It removes the overlap between music and math.
  - Other classes have yet to be checked.
  wrong: 0
  fix: The change resolves one conflict.
  decoys:
  - The school has no more scheduling work.
  reference_answer: A conclusion covering all classes needs evidence covering all conflicts.
  replies:
  - piece: The school has no more scheduling work.
    note: A conclusion covering all classes needs evidence covering all conflicts.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-map
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - A concert needs a room and a permit.
  - Booking the room settles everything.
  wrong: 1
  fix: We must check the permit too.
  decoys:
  - Only the permit matters.
  reference_answer: Both conditions are required together.
  replies:
  - piece: Only the permit matters.
    note: Both conditions are required together.
  stage: apply
- key: ct-contrast
  concept: ct-map
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two witnesses independently saw a red car. Remove one. What remains?
  options:
  - text: One supporting observation
    correct: true
  - text: No support at all
    note: Each witness can support the claim separately.
  reference_answer: Each witness can support the claim separately.
  difficulty: 3
- key: ct-transfer
  concept: ct-map
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A key opens a locker only with a PIN. Remove the PIN from the plan. What happens?
  options:
  - text: The plan loses a necessary step
    correct: true
  - text: The key suffices
    note: Linked requirements work together. Removing either breaks this route.
  reference_answer: Linked requirements work together. Removing either breaks this route.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-map -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Mapping an argument {#idea}
<!-- locator: Rule -->
<!-- short -->

Map the evidence, the claim it supports and the action it might justify. Remove a reason and check whether the remaining reason still works alone.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
The report supports investigating scope. A general release decision needs evidence of impact.

## Mapping an argument {#read}
<!-- locator: Full text -->

**A roof leaks and rain is forecast, so move the paintings. Which detail makes the forecast matter?** The paintings are under the leak.

Map the evidence, the claim it supports and the action it might justify. Remove a reason and check whether the remaining reason still works alone.

- Rain expected → Roof sealed → No leak risk
- Leak present → Dry forecast → No immediate rain
- Rain and leak → Art below → Move art

**What can we conclude?** A test failed on an old device. Check affected devices. The report supports investigating scope. A general release decision needs evidence of impact.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Validity and soundness](https://iep.utm.edu/val-snd/)
