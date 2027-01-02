---
slug: aie-23-stop
title: When an agent should stop
objectives:
- A request times out after submission. Is it safe to send a second copy immediately?
concepts:
- ai-stop
exercises:
- key: desk-count
  concept: ai-stop
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A service allows 1 initial call plus 2 retries. Maximum total attempts?
  answer: 3
  tolerance: 0
  reference_answer: 1 + 2 = 3.
  difficulty: 1
- key: desk-pair
  concept: ai-stop
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Budget exhausted”?
  typed: false
  text: 'Category: {{Stop}}'
  decoys:
  - Investigate
  reference_answer: “Budget exhausted” belongs under “Stop”. A timeout leaves the outcome unknown.
  difficulty: 2
- key: desk-classify
  concept: ai-stop
  kind: check
  dimension: application
  format: order
  prompt: Handle a timeout where a status check later confirms completion.
  reference_answer: Receive a timeout → Check the original request ID → Read the completion receipt → Report the
    confirmed result without resending.
  difficulty: 2
  items:
  - Receive a timeout
  - Check the original request ID
  - Read the completion receipt
  - Report the confirmed result without resending
- key: desk-repair
  concept: ai-stop
  kind: check
  dimension: application
  format: fix
  prompt: When an agent should stop. Which statement needs repair?
  lines:
  - A tool permits three total attempts. The third fails.
  - Start a fourth attempt automatically.
  wrong: 1
  fix: Stop and report the unresolved result.
  decoys:
  - Reset the counter after every error.
  replies:
  - piece: Reset the counter after every error.
    note: Resetting the counter makes the limit meaningless.
  reference_answer: Resetting the counter makes the limit meaningless.
  difficulty: 2
- key: desk-contrast
  concept: ai-stop
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Two retries have the same intent. Which key supports deduplication at a service that honors it?
  options:
  - text: The original operation key
    correct: true
  - text: A new key per retry
    note: The original key links attempts to one logical action.
  reference_answer: The original key links attempts to one logical action.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-stop
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A printer may already have produced a certificate. What avoids a duplicate?
  options:
  - text: Inspect the job ledger
    correct: true
  - text: Submit a second job ID
    note: The ledger can distinguish a completed job from a missing one.
  reference_answer: The ledger can distinguish a completed job from a missing one.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-stop
  kind: check
  dimension: application
  format: numeric
  prompt: The budget allows 8 calls including status checks. Three lookups and two status checks have run. How many
    calls remain?
  answer: 3
  tolerance: 0
  reference_answer: 8 − 3 − 2 = 3.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-stop
  kind: check
  dimension: application
  difficulty: 2
  prompt: A request timed out but the ledger says complete. How many additional submissions are needed?
  reference_answer: The original action already succeeded.
  format: numeric
  answer: 0
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-stop
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What do retries of one logical write share when deduplication is supported?
  reference_answer: Matching keys let the service recognize the same intention.
  format: blanks
  text: 'Answer: {{One operation key}}'
  decoys:
  - A different identity each time
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-stop -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A timeout leaves the outcome unknown. Before retrying a write, reconcile its status. A service that honors an idempotency key treats retries of the same operation as one effect. Cap attempts and ask a person when uncertainty remains.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Resetting the counter makes the limit meaningless.

## When an agent should stop {#read}
<!-- locator: Full text -->

**A request times out after submission. Is it safe to send a second copy immediately?** Check the first request’s status.

A timeout leaves the outcome unknown. Before retrying a write, reconcile its status. A service that honors an idempotency key treats retries of the same operation as one effect. Cap attempts and ask a person when uncertainty remains.

### Worked example
1. Timeout → Job unknown → Check status
2. Job exists → Same request → Do not resend
3. Limit hit → Still unknown → Escalate

### Review the claim
A tool permits three total attempts. The third fails. Stop and report the unresolved result. Resetting the counter makes the limit meaningless.

### Try another setting
A printer may already have produced a certificate. What avoids a duplicate? Inspect the job ledger. The ledger can distinguish a completed job from a missing one.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
