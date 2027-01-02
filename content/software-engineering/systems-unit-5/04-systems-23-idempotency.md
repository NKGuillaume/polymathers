---
slug: systems-23-idempotency
title: Idempotency
objectives:
- A payment succeeds but the reply is lost. What should stay the same on retry?
- An existing key arrives with a different total. What is safe?
concepts:
- idempotent-operations
exercises:
- key: trace
  concept: idempotent-operations
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Reserve key P for the purchase.
  items:
  - Reserve key P for the purchase
  - Commit the charge and result together
  - Replay that result on retry
  reference_answer: Reserve key P for the purchase → Commit the charge and result together → Replay that
    result on retry
  difficulty: 2
- key: measure
  concept: idempotent-operations
  kind: check
  dimension: application
  format: numeric
  prompt: Requests use keys A, A, B, C, B for matching purchases per key. How many charges should persist?
  answer: 3
  tolerance: 0
  reference_answer: Only three distinct intents exist.
  difficulty: 2
- key: repair
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Two simultaneous requests can both pass a separate check.
  difficulty: 2
  format: fix
  lines:
  - An idempotent operation has the same intended effect when repeated
  - Return the previous result for a matching retry and reject conflicting reuse
  - Check for a key then charge in a separate unprotected step
  wrong: 2
  fix: Make the key claim and effect atomic
  decoys:
  - Save the key only after sending the success reply
  replies:
  - piece: Save the key only after sending the success reply
    note: Two simultaneous requests can both pass a separate check. If the response vanishes before the
      key is saved, the next request can charge again. Close that failure window.
- key: decision
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: An existing key arrives with a different total. What is safe?
  reference_answer: The payload no longer matches the original intent.
  difficulty: 2
  format: blanks
  text: My decision is {{Reject the conflict}}.
  decoys:
  - Silently treat it as the first amount
  replies:
  - piece: Silently treat it as the first amount
    note: The payload no longer matches the original intent.
- key: new-case
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Seven retries follow one successful purchase with the same key. Count new charges from retries.
  reference_answer: All retries reuse the recorded result.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
- key: another-trace
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: A payment succeeds but the reply is lost. What should stay the same on retry?
  reference_answer: A stable ID lets the server recognize the same intent.
  difficulty: 2
  format: choice
  options:
  - text: The original operation ID
    correct: true
  - text: A newly generated ID for every attempt
    note: A stable ID lets the server recognize the same intent.
  case_of: trace
- key: another-measure
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Three distinct orders each arrive four times with stable keys. Total effects after deduplication?
  reference_answer: Every distinct key commits once.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: idempotent-operations
  prompt: Five submissions reuse one purchase key. Two further purchases each use a new key. How many
    charges result if all unique purchases succeed exactly once?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: One charge belongs to the repeated key, plus two independent charges.
- key: another-decision
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Requests use keys A, A, B, C, B for matching purchases per key. How many charges should persist?
  reference_answer: Only three distinct intents exist.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Four intended orders use distinct keys. One arrives once and the other three arrive three times
    each. How many duplicate deliveries must be suppressed?
  reference_answer: Each repeated order contributes two extras.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
  case_of: new-case
- key: count
  concept: idempotent-operations
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Three distinct orders each arrive four times with stable keys. Total effects after deduplication?
  reference_answer: Every distinct key commits once.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{3}}
- key: reason
  concept: idempotent-operations
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: An existing key arrives with a different total. What is safe?
  reference_answer: The payload no longer matches the original intent.
  difficulty: 3
  format: choice
  options:
  - text: Reject the conflict
    correct: true
  - text: Silently treat it as the first amount
    note: The payload no longer matches the original intent.
- key: elsewhere
  concept: idempotent-operations
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Four intended orders use distinct keys. One arrives once and the other three arrive three times
    each. How many duplicate deliveries must be suppressed?
  reference_answer: Each repeated order contributes two extras.
  difficulty: 3
  format: numeric
  answer: 6
  tolerance: 0
- key: first
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  prompt: A payment succeeds but the reply is lost. What should stay the same on retry?
  reference_answer: A stable ID lets the server recognize the same intent.
  difficulty: 2
  format: choice
  options:
  - text: The original operation ID
    correct: true
  - text: A newly generated ID for every attempt
    note: A stable ID lets the server recognize the same intent.
- key: sequence
  concept: idempotent-operations
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Reserve key P for the purchase
  - Commit the charge and result together
  - Replay that result on retry
  reference_answer: Reserve key P for the purchase → Commit the charge and result together → Replay that
    result on retry
  difficulty: 2
  stage: apply
---

## Idempotency {#prediction}
<!-- locator: Idempotency -->
<!-- concept: idempotent-operations -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: idempotent-operations -->
<!-- short -->

An idempotent operation has the same intended effect when repeated. Atomically record the request key, payload identity and result with the change. Return the previous result for a matching retry and reject conflicting reuse.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: idempotent-operations -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Make the key claim and effect atomic. Two simultaneous requests can both pass a separate check.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What should happen if the same key returns with a different amount?

## Idempotency {#read}
<!-- locator: Full text -->

**A payment succeeds but the reply is lost. What should stay the same on retry?** A stable ID lets the server recognize the same intent.

An idempotent operation has the same intended effect when repeated. Atomically record the request key, payload identity and result with the change. Return the previous result for a matching retry and reject conflicting reuse.

1. Reserve key P for the purchase
2. Commit the charge and result together
3. Replay that result on retry

**Requests use keys A, A, B, C, B for matching purchases per key. How many charges should persist?** Only three distinct intents exist.

Make the key claim and effect atomic. Two simultaneous requests can both pass a separate check.

**An existing key arrives with a different total. What is safe?** The payload no longer matches the original intent.

### Compare the outcomes
Two requests with the same payment key arrive together. A charge and its result can share one database transaction.

1. Separate checks → Both see free → 2 charges
2. Atomic claim → One owner → 1 charge
3. Retry after loss → Read result → 0 new charges

**Watch for this mistake.** If the response vanishes before the key is saved, the next request can charge again. Close that failure window.

**Think back.** What should happen if the same key returns with a different amount?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
