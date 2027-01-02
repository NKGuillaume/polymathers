---
slug: systems-09-rate-limiting
title: Rate limiting
objectives:
- One script uses the full public allowance. Which key isolates customers?
- Why can fixed windows allow a burst near a boundary?
concepts:
- rate-limiting
exercises:
- key: trace
  concept: rate-limiting
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Begin with three tokens.
  items:
  - Begin with three tokens
  - Accept three calls
  - Reject a fourth before refill
  reference_answer: Begin with three tokens → Accept three calls → Reject a fourth before refill
  difficulty: 2
- key: measure
  concept: rate-limiting
  kind: check
  dimension: application
  format: numeric
  prompt: A bucket has capacity 10 and starts empty. It gains 3 tokens per second. After 4 idle seconds
    how many calls can pass immediately?
  answer: 10
  tolerance: 0
  reference_answer: Refill stops at the cap.
  difficulty: 2
- key: repair
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Otherwise adding workers multiplies the effective quota.
  difficulty: 2
  format: fix
  lines:
  - Reset the allowance independently on every server
  - A rate limit caps accepted requests per key over time
  - A token bucket refills gradually up to its capacity and spends a token per accepted call
  wrong: 0
  fix: Coordinate usage for the same customer across servers
  decoys:
  - Give every server a fresh full allowance
  replies:
  - piece: Give every server a fresh full allowance
    note: Otherwise adding workers multiplies the effective quota. With separate full buckets, switching
      servers doubles the allowance. Trace one customer across both machines.
- key: decision
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: Why can fixed windows allow a burst near a boundary?
  reference_answer: The boundary resets the counter.
  difficulty: 2
  format: blanks
  text: My decision is {{Two allowances can be used seconds apart}}.
  decoys:
  - Unused tokens always transfer
  replies:
  - piece: Unused tokens always transfer
    note: The boundary resets the counter.
- key: new-case
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: A limit of 12 per minute receives 19 requests in one window. How many are refused?
  reference_answer: Seven exceed the allowance.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
- key: another-trace
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: One script uses the full public allowance. Which key isolates customers?
  reference_answer: A global limit cannot allocate each customer a share.
  difficulty: 2
  format: choice
  options:
  - text: A verified customer ID
    correct: true
  - text: A single global counter
    note: A global limit cannot allocate each customer a share.
  case_of: trace
- key: another-measure
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: A bucket has six tokens and spends four without refilling. Tokens left?
  reference_answer: Subtract the four calls.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: rate-limiting
  prompt: A bucket starts with five tokens and no refill. A client sends four requests to A and four to
    B. With one shared bucket, how many requests are rejected?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: All eight share five tokens.
- key: another-decision
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: A bucket has capacity 10 and starts empty. It gains 3 tokens per second. After 4 idle seconds
    how many calls can pass immediately?
  reference_answer: Refill stops at the cap.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: rate-limiting
  kind: check
  dimension: application
  prompt: A bucket capped at nine has four tokens. It gains three per second for two seconds, then spends
    six. How many tokens remain?
  reference_answer: The cap discards one before spending.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: rate-limiting
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A bucket has six tokens and spends four without refilling. Tokens left?
  reference_answer: Subtract the four calls.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{2}}
- key: reason
  concept: rate-limiting
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Why can fixed windows allow a burst near a boundary?
  reference_answer: The boundary resets the counter.
  difficulty: 3
  format: choice
  options:
  - text: Unused tokens always transfer
    note: The boundary resets the counter.
  - text: Two allowances can be used seconds apart
    correct: true
- key: elsewhere
  concept: rate-limiting
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A bucket capped at nine has four tokens. It gains three per second for two seconds, then spends
    six. How many tokens remain?
  reference_answer: The cap discards one before spending.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: rate-limiting
  kind: end_check
  stage: apply
  dimension: application
  prompt: One script uses the full public allowance. Which key isolates customers?
  reference_answer: A global limit cannot allocate each customer a share.
  difficulty: 2
  format: choice
  options:
  - text: A verified customer ID
    correct: true
  - text: A single global counter
    note: A global limit cannot allocate each customer a share.
- key: sequence
  concept: rate-limiting
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Begin with three tokens
  - Accept three calls
  - Reject a fourth before refill
  reference_answer: Begin with three tokens → Accept three calls → Reject a fourth before refill
  difficulty: 2
  stage: apply
---

## Rate limiting {#prediction}
<!-- locator: Rate limiting -->
<!-- concept: rate-limiting -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: rate-limiting -->
<!-- short -->

A rate limit caps accepted requests per key over time. In a fixed window the counter resets at a boundary. A token bucket refills gradually up to its capacity and spends a token per accepted call.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: rate-limiting -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Coordinate usage for the same customer across servers. Otherwise adding workers multiplies the effective quota.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What should the next request see after one token refills?

## Rate limiting {#read}
<!-- locator: Full text -->

**One script uses the full public allowance. Which key isolates customers?** A global limit cannot allocate each customer a share.

A rate limit caps accepted requests per key over time. In a fixed window the counter resets at a boundary. A token bucket refills gradually up to its capacity and spends a token per accepted call.

1. Begin with three tokens
2. Accept three calls
3. Reject a fourth before refill

**A bucket has capacity 10 and starts empty. It gains 3 tokens per second. After 4 idle seconds how many calls can pass immediately?** Refill stops at the cap.

Coordinate usage for the same customer across servers. Otherwise adding workers multiplies the effective quota.

**Why can fixed windows allow a burst near a boundary?** The boundary resets the counter.

### Compare the outcomes
A customer has three tokens shared across servers. Each accepted call costs one. No refill occurs during this run.

1. Two calls to A → Spend 2 → 1 left
2. One call to B → Spend 1 → 0 left
3. Back to A → Empty bucket → Reject

**Watch for this mistake.** With separate full buckets, switching servers doubles the allowance. Trace one customer across both machines.

**Think back.** What should the next request see after one token refills?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
