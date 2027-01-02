---
slug: ct-13-burden
title: The burden of proof
objectives:
- A vendor claims a filter removes every duplicate. Who should supply the initial evidence?
concepts:
- ct-burden
exercises:
- key: ct-recall
  concept: ct-burden
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “The bridge is unsafe” belong?
  typed: false
  text: Choose {{Makes a claim}}.
  decoys:
  - Suspends judgment
  reference_answer: “The bridge is unsafe” belongs under “Makes a claim”. The person asserting a claim owes evidence
    suited to its scope. Withholding belief leaves the opposite claim open. Asserting the opposite creates a new
    burden.
  difficulty: 2
- key: ct-apply
  concept: ct-burden
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “I cannot tell yet”.
  typed: false
  text: Choose {{Suspends judgment}}.
  decoys:
  - Makes a claim
  reference_answer: “I cannot tell yet” belongs under “Suspends judgment”. The person asserting a claim owes evidence
    suited to its scope. Withholding belief leaves the opposite claim open. Asserting the opposite creates a new
    burden.
  difficulty: 1
- key: ct-groups
  concept: ct-burden
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Makes a claim:
    - The bridge is safe
    Suspends judgment:
    - I need more data
  reference_answer: “The bridge is safe” belongs under “Makes a claim”. “I need more data” belongs under “Suspends
    judgment”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-burden
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - Nobody has disproved a rumor.
  - The rumor is confirmed.
  wrong: 1
  fix: The rumor is unresolved.
  decoys:
  - The rumor is false.
  replies:
  - piece: The rumor is false.
    note: An empty record establishes neither side by itself.
  reference_answer: An empty record establishes neither side by itself.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-burden
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - A startup promises a battery that lasts a year.
  - Nobody has tested it independently.
  - Skeptics must disprove the promise before questioning it.
  wrong: 2
  fix: The startup should provide its test results.
  decoys:
  - Silence confirms the promised lifetime.
  reference_answer: A claim creates a burden to support it. Skeptics may wait for evidence.
  replies:
  - piece: Silence confirms the promised lifetime.
    note: A claim creates a burden to support it. Skeptics may wait for evidence.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-burden
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - The story is true.
  - Nobody has checked it yet.
  wrong: 0
  fix: We need evidence first.
  decoys:
  - The story is false.
  reference_answer: Lack of checking supports neither verdict.
  replies:
  - piece: The story is false.
    note: Lack of checking supports neither verdict.
  stage: apply
- key: ct-contrast
  concept: ct-burden
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A thorough camera search finds no parked truck in a covered bay. Can absence be informative?
  options:
  - text: Yes, if a truck would be visible
    correct: true
  - text: No, never
    note: A reliable search that should have found something can count against its presence.
  reference_answer: A reliable search that should have found something can count against its presence.
  difficulty: 3
- key: ct-transfer
  concept: ct-burden
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A reviewer says a report is unproven. Has the reviewer claimed fraud?
  options:
  - text: 'No'
    correct: true
  - text: 'Yes'
    note: Questioning support and alleging deception carry different burdens.
  reference_answer: Questioning support and alleging deception carry different burdens.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-burden -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## The burden of proof {#idea}
<!-- locator: Rule -->
<!-- short -->

The person asserting a claim owes evidence suited to its scope. Withholding belief leaves the opposite claim open. Asserting the opposite creates a new burden.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
An empty record establishes neither side by itself.

## The burden of proof {#read}
<!-- locator: Full text -->

**A vendor claims a filter removes every duplicate. Who should supply the initial evidence?** The vendor.

The person asserting a claim owes evidence suited to its scope. Withholding belief leaves the opposite claim open. Asserting the opposite creates a new burden.

- Promise → All removed → Ask for tests
- No tests → Claim pending → Withhold
- One duplicate → Universal fails → Reject

**What can we conclude?** Nobody has disproved a rumor. The rumor is unresolved. An empty record establishes neither side by itself.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Civic Online Reasoning](https://cor.inquirygroup.org/)
