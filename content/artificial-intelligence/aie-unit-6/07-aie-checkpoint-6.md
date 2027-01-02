---
slug: aie-checkpoint-6
title: 'Checkpoint: A bank support team'
objectives:
- Checks, proof and trust
concepts:
- ai-regression
- ai-run-evidence
- ai-invariants
- ai-delegation
- guardrails-and-feedback
exercises:
- key: field-01
  concept: ai-regression
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A chatbot confuses a pending transaction with a settled one. What belongs in the test set?
  reference_answer: A contrasting pair tests the decision boundary.
  format: choice
  options:
  - text: Reviewed examples of both statuses
    correct: true
  - text: A collection of apologies
    note: A contrasting pair tests the decision boundary.
- key: field-02
  concept: ai-run-evidence
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A support update claims every case passed. What evidence checks that the right build ran?
  reference_answer: The identifiers connect outcomes to the required checks.
  format: choice
  options:
  - text: Execution record with revision and case IDs
    correct: true
  - text: A screenshot of a green icon
    note: The identifiers connect outcomes to the required checks.
- key: field-03
  concept: ai-invariants
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The policy forbids revealing another account’s balance. One reply out of 600 does so. How many violations
    occurred?
  reference_answer: Each unauthorized disclosure violates the rule.
  format: numeric
  answer: 1
  tolerance: 0
- key: field-04
  concept: ai-delegation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A bot can explain public opening hours. Which expansion needs its own review?
  reference_answer: New side effects need new evidence and authority.
  format: choice
  options:
  - text: Initiating a transfer
    correct: true
  - text: Repeating the opening hours
    note: New side effects need new evidence and authority.
- key: field-05
  concept: guardrails-and-feedback
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Chat errors rise from 3 in 100 to 9 in 100. How many percentage points is the increase?
  reference_answer: Nine percent minus three percent gives six points.
  format: numeric
  answer: 6
  tolerance: 0
- key: field-06
  concept: ai-regression
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Four verified corrections each produce an original replay and a contrast test. How many new cases?
  reference_answer: Two per correction times four.
  format: numeric
  answer: 8
  tolerance: 0
- key: field-07
  concept: ai-run-evidence
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A required suite has 50 checks. Forty pass, six fail and the rest never run. How many are untested?
  reference_answer: Subtract all recorded outcomes.
  format: numeric
  answer: 4
  tolerance: 0
- key: field-08
  concept: ai-invariants
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Which policy can one example disprove?
  reference_answer: A universal statement fails with one counterexample.
  format: choice
  options:
  - text: Every balance lookup has permission
    correct: true
  - text: Most replies are brief
    note: A universal statement fails with one counterexample.
- key: field-09
  concept: ai-delegation
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: An autonomous pilot works for small amounts only. Which evidence is missing for a larger limit?
  reference_answer: The proposed scope is outside the pilot.
  format: choice
  options:
  - text: Results on larger requests under supervision
    correct: true
  - text: More small requests alone
    note: The proposed scope is outside the pilot.
- key: field-10
  concept: guardrails-and-feedback
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The alert limit is strictly above 5%. Five errors occur in 100 requests. Does this cross the trigger?
  reference_answer: The specified comparison excludes equality.
  format: choice
  options:
  - text: No, it equals the limit
    correct: true
  - text: Yes, equality is above the limit
    note: The specified comparison excludes equality.
---

## A bank support team {#brief}
<!-- locator: Field test -->
<!-- short -->

Apply what you learned about checks, proof and trust in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## A bank support team {#read}
<!-- locator: Full text -->

Apply what you learned about checks, proof and trust in a new setting. Work through ten short decisions. Use only the evidence supplied in each case.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
