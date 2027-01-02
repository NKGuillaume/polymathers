---
slug: ct-incident-1
title: 'Incident: The popular editorial'
objectives:
- Survey residents independently
concepts:
- ct-assumptions
exercises:
- key: ct-argument-incident
  kind: check
  concept: ct-assumptions
  dimension: analysis
  format: fix
  difficulty: 3
  prompt: Which part of this argument needs repair?
  lines:
  - The editorial has 900 likes.
  - It asks for a new study hall.
  - Every like represents a local voter.
  - The council wants an estimate of local backing.
  wrong: 2
  fix: The location of voters needs checking.
  decoys:
  - Each like counts as a local vote.
  reference_answer: The proposal depends on who clicked. Approval from unknown readers cannot establish local support.
  replies:
  - piece: Each like counts as a local vote.
    note: The proposal depends on who clicked. Approval from unknown readers cannot establish local support.
- key: explain
  concept: ct-assumptions
  kind: check
  dimension: application
  difficulty: 2
  prompt: What undermines the draft?
  reference_answer: The proposal depends on who clicked. Approval from unknown readers cannot establish local support.
  format: choice
  options:
  - text: The audience is unidentified
    correct: true
  - text: A study hall cannot be popular
    note: The proposal depends on who clicked. Approval from unknown readers cannot establish local support.
- key: act
  concept: ct-assumptions
  kind: check
  dimension: application
  difficulty: 2
  prompt: What should the editor do next?
  reference_answer: The proposal depends on who clicked. Approval from unknown readers cannot establish local support.
  format: choice
  options:
  - text: Survey residents independently
    correct: true
  - text: Buy more promotion
    note: The proposal depends on who clicked. Approval from unknown readers cannot establish local support.
- key: audit
  concept: ct-assumptions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Can a local resident click without being eligible to vote?
  reference_answer: Residence and voter eligibility may differ.
  format: choice
  options:
  - text: 'Yes'
    correct: true
  - text: 'No'
    note: Residence and voter eligibility may differ.
- key: recheck
  concept: ct-assumptions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A petition counts signatures. What would establish unique signers?
  reference_answer: A single person might appear repeatedly.
  format: choice
  options:
  - text: Check for duplicates
    correct: true
  - text: Count the pages
    note: A single person might appear repeatedly.
- key: next
  concept: ct-assumptions
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An online ballot has 600 entries from 150 verified accounts. What should a claim about voters distinguish?
  reference_answer: Repeated submissions cannot each establish a separate voter.
  format: choice
  options:
  - text: People from entries
    correct: true
  - text: Morning entries from evening entries
    note: Repeated submissions cannot each establish a separate voter.
---

## The popular editorial {#inspect}
<!-- locator: Newsroom -->
<!-- short -->

Read the draft as an editor. Challenge one sentence before deciding what to do.

<!-- task: ct-argument-incident -->

<!-- task: explain -->

<!-- task: act -->

## The popular editorial {#read}
<!-- locator: Full text -->

The editorial has 900 likes. It asks for a new study hall. Every like represents a local voter. The council wants an estimate of local backing.

The proposal depends on who clicked. Approval from unknown readers cannot establish local support. Survey residents independently.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Validity and soundness](https://iep.utm.edu/val-snd/)
