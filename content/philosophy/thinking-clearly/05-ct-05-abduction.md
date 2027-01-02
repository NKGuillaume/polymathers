---
slug: ct-05-abduction
title: The best explanation
objectives:
- The floor is wet near a window. What best separates rain from a leaking pipe?
concepts:
- ct-abduction
exercises:
- key: ct-recall
  concept: ct-abduction
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Try that lamp in a working socket” belong?
  typed: false
  text: Choose {{Separates power loss from lamp failure}}.
  decoys:
  - Fits both
  reference_answer: “Try that lamp in a working socket” belongs under “Separates power loss from lamp failure”.
    An explanation earns support when it predicts an observation a rival would struggle to explain. A good fit still
    leaves room for a third cause.
  difficulty: 2
- key: ct-apply
  concept: ct-abduction
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “The bulb gives no light”.
  typed: false
  text: Choose {{Fits both}}.
  decoys:
  - Separates power loss from lamp failure
  reference_answer: “The bulb gives no light” belongs under “Fits both”. An explanation earns support when it predicts
    an observation a rival would struggle to explain. A good fit still leaves room for a third cause.
  difficulty: 1
- key: ct-groups
  concept: ct-abduction
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Separates power loss from lamp failure:
    - Test a second lamp in that socket
    Fits both:
    - A dark room
  reference_answer: “Test a second lamp in that socket” belongs under “Separates power loss from lamp failure”.
    “A dark room” belongs under “Fits both”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-abduction
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - Sign-ins fell during an outage and a holiday.
  - Only the outage mattered.
  wrong: 1
  fix: Compare unaffected sites.
  decoys:
  - Only the holiday mattered.
  replies:
  - piece: Only the holiday mattered.
    note: A similar site with the same holiday and no outage helps separate the causes.
  reference_answer: A similar site with the same holiday and no outage helps separate the causes.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-abduction
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - Two laptops failed during the storm.
  - Both also received an update.
  - Lightning is the only possible cause.
  wrong: 2
  fix: Test the update on an unaffected machine.
  decoys:
  - The update is the only possible cause.
  reference_answer: The timing fits two explanations. Compare their different predictions.
  replies:
  - piece: The update is the only possible cause.
    note: The timing fits two explanations. Compare their different predictions.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-abduction
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - A candle went out near an open door.
  - The wind was the only possible cause.
  wrong: 1
  fix: Check how much wax remains.
  decoys:
  - The door proves the cause.
  reference_answer: An exhausted candle provides a competing explanation.
  replies:
  - piece: The door proves the cause.
    note: An exhausted candle provides a competing explanation.
  stage: apply
- key: ct-contrast
  concept: ct-abduction
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A build fails on one laptop. Which test isolates a local dependency?
  options:
  - text: Use the same code in a clean environment
    correct: true
  - text: Change the code and laptop together
    note: Keep the program fixed while varying the environment.
  reference_answer: Keep the program fixed while varying the environment.
  difficulty: 3
- key: ct-transfer
  concept: ct-abduction
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A café blames slow service on staffing. What finding favors a faulty till instead?
  options:
  - text: The queue clears after a till swap with the same staff
    correct: true
  - text: Customers report long waits
    note: The swap changes one candidate cause while holding staffing steady.
  reference_answer: The swap changes one candidate cause while holding staffing steady.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-abduction -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## The best explanation {#idea}
<!-- locator: Rule -->
<!-- short -->

An explanation earns support when it predicts an observation a rival would struggle to explain. A good fit still leaves room for a third cause.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
A similar site with the same holiday and no outage helps separate the causes.

## The best explanation {#read}
<!-- locator: Full text -->

**The floor is wet near a window. What best separates rain from a leaking pipe?** Check whether water flows during dry weather.

An explanation earns support when it predicts an observation a rival would struggle to explain. A good fit still leaves room for a third cause.

- Both plausible → Wet floor → Unresolved
- Pipe isolated → Water still flows → Check another source
- Window sealed → Rain stays out → Supports rain

**What can we conclude?** Sign-ins fell during an outage and a holiday. Compare unaffected sites. A similar site with the same holiday and no outage helps separate the causes.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Validity and soundness](https://iep.utm.edu/val-snd/)
