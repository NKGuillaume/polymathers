---
slug: ct-14-standard
title: How much evidence is enough
objectives:
- An assistant correctly quotes a policy then predicts a fee waiver. Which claim needs a second check?
concepts:
- ct-standard
exercises:
- key: ct-recall
  concept: ct-standard
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Try a local copy” belong?
  typed: false
  text: Choose {{Reversible test}}.
  decoys:
  - Hard to undo
  reference_answer: “Try a local copy” belongs under “Reversible test”. Match the evidence to each claim and to
    the consequence of error. A small reversible trial may need less evidence than a public commitment. Ask what
    result would change the action.
  difficulty: 2
- key: ct-apply
  concept: ct-standard
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Destroy the only copy”.
  typed: false
  text: Choose {{Hard to undo}}.
  decoys:
  - Reversible test
  reference_answer: “Destroy the only copy” belongs under “Hard to undo”. Match the evidence to each claim and to
    the consequence of error. A small reversible trial may need less evidence than a public commitment. Ask what
    result would change the action.
  difficulty: 1
- key: ct-groups
  concept: ct-standard
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Reversible test:
    - Preview a draft
    Hard to undo:
    - Publish a private file
  reference_answer: “Preview a draft” belongs under “Reversible test”. “Publish a private file” belongs under “Hard
    to undo”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-standard
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - One dry run succeeded.
  - Guaranteed safe at scale.
  wrong: 1
  fix: Expand the trial cautiously.
  decoys:
  - Skip all further checks.
  replies:
  - piece: Skip all further checks.
    note: A sample of one does not test rare conditions or high loads.
  reference_answer: A sample of one does not test rare conditions or high loads.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-standard
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The demo succeeded on one branch.
  - That is enough to replace every checkout tonight.
  - The other branches use different hardware.
  wrong: 1
  fix: Test a branch with different hardware first.
  decoys:
  - A successful demo eliminates deployment risk.
  reference_answer: The cost of a failure and the untested differences call for a smaller next step.
  replies:
  - piece: A successful demo eliminates deployment risk.
    note: The cost of a failure and the untested differences call for a smaller next step.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-standard
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - One user liked the design.
  - We can guarantee universal approval.
  wrong: 1
  fix: We have one positive report.
  decoys:
  - No user could dislike it.
  reference_answer: One response cannot cover every user.
  replies:
  - piece: No user could dislike it.
    note: One response cannot cover every user.
  stage: apply
- key: ct-contrast
  concept: ct-standard
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Which decision needs stronger support given the same uncertainty?
  options:
  - text: Announcing a permanent closure
    correct: true
  - text: Preparing a private draft
    note: Others can act on the announcement before a correction reaches them.
  reference_answer: Others can act on the announcement before a correction reaches them.
  difficulty: 3
- key: ct-transfer
  concept: ct-standard
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A source verifies dates but says nothing about motives. What can an editor state confidently?
  options:
  - text: The verified dates
    correct: true
  - text: The author’s intent
    note: Evidence for one part of a story cannot support an unrelated inference.
  reference_answer: Evidence for one part of a story cannot support an unrelated inference.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-standard -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## How much evidence is enough {#idea}
<!-- locator: Rule -->
<!-- short -->

Match the evidence to each claim and to the consequence of error. A small reversible trial may need less evidence than a public commitment. Ask what result would change the action.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
A sample of one does not test rare conditions or high loads.

## How much evidence is enough {#read}
<!-- locator: Full text -->

**An assistant correctly quotes a policy then predicts a fee waiver. Which claim needs a second check?** The waiver prediction.

Match the evidence to each claim and to the consequence of error. A small reversible trial may need less evidence than a public commitment. Ask what result would change the action.

- Quote → Original text → Supported
- Prediction → No decision yet → Uncertain
- Commitment → Written approval → Can proceed

**What can we conclude?** One dry run succeeded. Expand the trial cautiously. A sample of one does not test rare conditions or high loads.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Civic Online Reasoning](https://cor.inquirygroup.org/)
