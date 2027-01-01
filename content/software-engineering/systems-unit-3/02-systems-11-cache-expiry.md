---
slug: systems-11-cache-expiry
title: Cache expiry
objectives:
- A cached link lasts 60 seconds. It changes one second after fill. How long could old data remain?
- What limits a burst on one expired key?
concepts:
- cache-invalidation
exercises:
- key: trace
  concept: cache-invalidation
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Fill at second 10 with lifetime 30
  - Change the source at 15
  - Reload on the first request at or after 40
  reference_answer: Fill at second 10 with lifetime 30 → Change the source at 15 → Reload on the first request
    at or after 40
  difficulty: 2
- key: measure
  concept: cache-invalidation
  kind: check
  dimension: application
  format: numeric
  prompt: A value loaded at second 12 has a 45-second lifetime. At what second does it expire?
  answer: 57
  tolerance: 0
  reference_answer: Add the lifetime to the fill time.
  difficulty: 2
- key: repair
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: A hot entry might otherwise never refresh.
  difficulty: 2
  format: fix
  lines:
  - Time to live sets a deadline for reuse after a fill
  - When many requests miss together, let one refill and have the others wait
  - Extend expiry after every hit even when freshness has a hard bound
  wrong: 2
  fix: Enforce a deadline measured from the last real refresh
  decoys:
  - Restart the lifetime after every cache read
  replies:
  - piece: Restart the lifetime after every cache read
    note: A hot entry might otherwise never refresh.
- key: decision
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: What limits a burst on one expired key?
  reference_answer: One source request can supply every waiter.
  difficulty: 2
  format: blanks
  text: My decision is {{Combine concurrent loads for that key}}.
  decoys:
  - Give all readers identical retry delays
  replies:
  - piece: Give all readers identical retry delays
    note: One source request can supply every waiter.
- key: new-case
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: Sixty simultaneous misses share one refill. How many source reads are saved compared with independent
    loads?
  reference_answer: Only the leader reads.
  difficulty: 2
  format: numeric
  answer: 59
  tolerance: 0
- key: another-trace
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: A cached link lasts 60 seconds. It changes one second after fill. How long could old data remain?
  reference_answer: The expiry clock starts at fill.
  difficulty: 2
  format: choice
  options:
  - text: 59 seconds
    correct: true
  - text: One second
    note: The expiry clock starts at fill.
  case_of: trace
- key: another-measure
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: Expiry is at second 63. At second 51 how many seconds remain?
  reference_answer: Subtract the current time.
  difficulty: 2
  format: numeric
  answer: 12
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: What limits a burst on one expired key?
  reference_answer: One source request can supply every waiter.
  difficulty: 2
  format: choice
  options:
  - text: Combine concurrent loads for that key
    correct: true
  - text: Give all readers identical retry delays
    note: One source request can supply every waiter.
  case_of: repair
- key: another-decision
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: A value loaded at second 12 has a 45-second lifetime. At what second does it expire?
  reference_answer: Add the lifetime to the fill time.
  difficulty: 2
  format: numeric
  answer: 57
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: cache-invalidation
  kind: check
  dimension: application
  prompt: A value is valid until second 90. Explicit invalidation arrives at second 61. How many seconds earlier
    is reuse stopped?
  reference_answer: The deadline moves from 90 to 61.
  difficulty: 3
  format: numeric
  answer: 29
  tolerance: 0
  case_of: new-case
- key: count
  concept: cache-invalidation
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Expiry is at second 63. At second 51 how many seconds remain?
  reference_answer: Subtract the current time.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{12}}
- key: reason
  concept: cache-invalidation
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What limits a burst on one expired key?
  reference_answer: One source request can supply every waiter.
  difficulty: 3
  format: choice
  options:
  - text: Combine concurrent loads for that key
    correct: true
  - text: Give all readers identical retry delays
    note: One source request can supply every waiter.
- key: elsewhere
  concept: cache-invalidation
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A value is valid until second 90. Explicit invalidation arrives at second 61. How many seconds earlier
    is reuse stopped?
  reference_answer: The deadline moves from 90 to 61.
  difficulty: 3
  format: numeric
  answer: 29
  tolerance: 0
- key: first
  concept: cache-invalidation
  kind: end_check
  stage: apply
  dimension: application
  prompt: A cached link lasts 60 seconds. It changes one second after fill. How long could old data remain?
  reference_answer: The expiry clock starts at fill.
  difficulty: 2
  format: choice
  options:
  - text: 59 seconds
    correct: true
  - text: One second
    note: The expiry clock starts at fill.
- key: sequence
  concept: cache-invalidation
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Fill at second 10 with lifetime 30
  - Change the source at 15
  - Reload on the first request at or after 40
  reference_answer: Fill at second 10 with lifetime 30 → Change the source at 15 → Reload on the first request
    at or after 40
  difficulty: 2
  stage: apply
---

## Cache expiry {#prediction}
<!-- locator: Cache expiry -->
<!-- concept: cache-invalidation -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: cache-invalidation -->
<!-- short -->

Time to live sets a deadline for reuse after a fill. An explicit invalidation evicts a known outdated entry earlier. When many requests miss together, let one refill and have the others wait.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: cache-invalidation -->
<!-- short -->

**A cached link lasts 60 seconds. It changes one second after fill. How long could old data remain?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Enforce a deadline measured from the last real refresh. A hot entry might otherwise never refresh.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
One source request can supply every waiter.

**Check your result.** Sixty simultaneous misses share one refill. How many source reads are saved compared with independent loads? 59. Only the leader reads.

## Cache expiry {#read}
<!-- locator: Full text -->

**A cached link lasts 60 seconds. It changes one second after fill. How long could old data remain?** The expiry clock starts at fill.

Time to live sets a deadline for reuse after a fill. An explicit invalidation evicts a known outdated entry earlier. When many requests miss together, let one refill and have the others wait.

1. Fill at second 10 with lifetime 30
2. Change the source at 15
3. Reload on the first request at or after 40

**A value loaded at second 12 has a 45-second lifetime. At what second does it expire?** Add the lifetime to the fill time.

Enforce a deadline measured from the last real refresh. A hot entry might otherwise never refresh.

**What limits a burst on one expired key?** One source request can supply every waiter.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
