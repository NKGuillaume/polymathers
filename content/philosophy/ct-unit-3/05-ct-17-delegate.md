---
slug: ct-17-delegate
title: 'Delegation: hand it over or keep it'
objectives:
- An assistant can draft a cancellation or send it immediately. Which step should remain with the owner when the
  booking is nonrefundable?
concepts:
- ct-delegate
exercises:
- key: ct-recall
  concept: ct-delegate
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Where does “Draft a reply” belong?
  typed: false
  text: Choose {{Prepare}}.
  decoys:
  - Commit
  reference_answer: “Draft a reply” belongs under “Prepare”. Delegation transfers a task while accountability stays
    with a named person. Check the evidence, the power being granted and how to reverse mistakes. Require approval
    before an irreversible step.
  difficulty: 2
- key: ct-apply
  concept: ct-delegate
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Classify “Issue a refund”.
  typed: false
  text: Choose {{Commit}}.
  decoys:
  - Prepare
  reference_answer: “Issue a refund” belongs under “Commit”. Delegation transfers a task while accountability stays
    with a named person. Check the evidence, the power being granted and how to reverse mistakes. Require approval
    before an irreversible step.
  difficulty: 1
- key: ct-groups
  concept: ct-delegate
  kind: check
  dimension: application
  format: sort
  prompt: Separate the two kinds of statements.
  groups:
    Prepare:
    - Compare two quotes
    Commit:
    - Accept a contract
  reference_answer: “Compare two quotes” belongs under “Prepare”. “Accept a contract” belongs under “Commit”.
  difficulty: 2
- key: ct-argument-practice
  concept: ct-delegate
  kind: check
  dimension: application
  format: fix
  prompt: Which sentence needs repair?
  lines:
  - A tool summarizes applications accurately.
  - It may reject candidates.
  wrong: 1
  fix: Keep decisions with reviewers.
  decoys:
  - No audit is needed.
  replies:
  - piece: No audit is needed.
    note: Summarizing and making a consequential judgment require different authority.
  reference_answer: Summarizing and making a consequential judgment require different authority.
  difficulty: 2
- key: ct-argument
  kind: end_check
  concept: ct-delegate
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The tool can draft a payroll change.
  - It can therefore approve its own changes.
  - A manager currently verifies the amounts.
  wrong: 1
  fix: Keep approval separate from drafting.
  decoys:
  - Let the tool authorize larger payments too.
  reference_answer: Producing a draft demonstrates no authority to move money.
  replies:
  - piece: Let the tool authorize larger payments too.
    note: Producing a draft demonstrates no authority to move money.
  stage: apply
- key: ct-argument-guided
  kind: end_check
  concept: ct-delegate
  dimension: analysis
  format: fix
  difficulty: 1
  prompt: Compare the two sentences. Which claim goes beyond its support?
  lines:
  - Let the assistant sign the lease.
  - It can summarize the lease.
  wrong: 0
  fix: Ask the authorized signer to review it.
  decoys:
  - Let it accept every term.
  reference_answer: Reading a document grants no signing power.
  replies:
  - piece: Let it accept every term.
    note: Reading a document grants no signing power.
  stage: apply
- key: ct-contrast
  concept: ct-delegate
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A reviewer sees only a button labeled approve. What is missing?
  options:
  - text: The proposed change and consequence
    correct: true
  - text: A larger button
    note: A person cannot meaningfully review a hidden action.
  reference_answer: A person cannot meaningfully review a hidden action.
  difficulty: 3
- key: ct-transfer
  concept: ct-delegate
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A scheduling assistant proposes two meeting times. What can it do without authority to commit others?
  options:
  - text: Display alternatives
    correct: true
  - text: Cancel existing appointments
    note: Suggesting times leaves the final choice with participants.
  reference_answer: Suggesting times leaves the final choice with participants.
  difficulty: 4
---

## What follows? {#predict}
<!-- locator: Prediction -->
<!-- concept: ct-delegate -->
<!-- short -->

<!-- figure: 1 -->

### Change one condition
<!-- figure: 2 -->

## Delegation: hand it over or keep it {#idea}
<!-- locator: Rule -->
<!-- short -->

Delegation transfers a task while accountability stays with a named person. Check the evidence, the power being granted and how to reverse mistakes. Require approval before an irreversible step.

<!-- task: ct-groups -->

<!-- task: ct-argument-practice -->

### Test the limit
Summarizing and making a consequential judgment require different authority.

## Delegation: hand it over or keep it {#read}
<!-- locator: Full text -->

**An assistant can draft a cancellation or send it immediately. Which step should remain with the owner when the booking is nonrefundable?** Sending.

Delegation transfers a task while accountability stays with a named person. Check the evidence, the power being granted and how to reverse mistakes. Require approval before an irreversible step.

- Draft → Private preview → Low consequence
- Send → Booking lost → Approval first
- Unclear terms → Pause → Ask owner

**What can we conclude?** A tool summarizes applications accurately. Keep decisions with reviewers. Summarizing and making a consequential judgment require different authority.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Civic Online Reasoning](https://cor.inquirygroup.org/)
