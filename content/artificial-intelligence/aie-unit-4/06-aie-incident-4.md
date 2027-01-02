---
slug: aie-incident-4
title: 'Incident: Forty copies'
objectives:
- Retries lost the original identity
concepts:
- ai-stop
exercises:
- key: case
  concept: ai-stop
  kind: check
  format: steps
  dimension: analysis
  prompt: One transcript request produced forty dispatches. Inspect the retry trace.
  code:
  - User confirmed once
  - Every attempt got a fresh ID
  - 40 calls after timeouts
  - All 40 accepted
  reference_answer: The service treated retries as distinct operations. A stable key needs support from the receiving
    service.
  difficulty: 3
  solved:
  - Retries lost the original identity
  - Every attempt got a fresh ID
  - Stop sends and reconcile receipts. Replay one request with one stable key in a simulator and verify a single
    effect.
  parts:
  - kind: choice
    ask: Which claim fits the evidence?
    right:
    - Retries lost the original identity
    wrong:
    - t: The user placed forty orders
      note: The service treated retries as distinct operations. A stable key needs support from the receiving service.
    reply: The service treated retries as distinct operations. A stable key needs support from the receiving service.
  - kind: line
    ask: Which entry best separates the two explanations?
    isLog: true
    right: 2
    miss: Find the observation that directly tests the claim.
    reply: Every attempt got a fresh ID
  - kind: choice
    ask: What would you change and retest?
    right:
    - Stop sends and reconcile receipts. Replay one request with one stable key in a simulator and verify a single
      effect.
    wrong:
    - t: Increase the retry budget
      note: The service treated retries as distinct operations. A stable key needs support from the receiving service.
    reply: The service treated retries as distinct operations. A stable key needs support from the receiving service.
- key: retry-case
  concept: ai-stop
  kind: check
  dimension: application
  difficulty: 2
  prompt: A service groups four retries under one key and honors it. How many effects for one successful operation?
  reference_answer: The key identifies one operation.
  format: numeric
  answer: 1
  tolerance: 0
  case_of: case
- key: evidence
  concept: ai-stop
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: How many dispatches exceeded the one requested?
  reference_answer: Forty sends minus one expected send.
  format: numeric
  answer: 39
  tolerance: 0
- key: challenge
  concept: ai-stop
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A receipt exists after a timeout. What should the worker avoid?
  reference_answer: The service already accepted the request.
  format: choice
  options:
  - text: A second submission
    correct: true
  - text: Checking the receipt
    note: The service already accepted the request.
---

## Forty copies {#investigate}
<!-- locator: Investigation -->
<!-- short -->

Inspect the fictional Front Desk log. Pick a claim, point to the strongest evidence and decide how to test the repair.

<!-- task: case -->

## Forty copies {#read}
<!-- locator: Full text -->

One transcript request produced forty dispatches. Inspect the retry trace.

- User confirmed once
- Every attempt got a fresh ID
- 40 calls after timeouts
- All 40 accepted

**Finding.** The service treated retries as distinct operations. A stable key needs support from the receiving service. Stop sends and reconcile receipts. Replay one request with one stable key in a simulator and verify a single effect.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
