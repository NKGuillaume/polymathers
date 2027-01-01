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
  prompt: Order the steps to trace this case. Fill at second 10 with lifetime 30.
  items:
  - Fill at second 10 with lifetime 30
  - Change the source at 15
  - Reload on the first request at or after 40
  reference_answer: Fill at second 10 with lifetime 30 → Change the source at 15 → Reload on the first
    request at or after 40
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
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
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
    note: A hot entry might otherwise never refresh. Repeated reads can keep a sliding expiry alive forever.
      Track time since the last source validation.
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
  kind: check
  case_of: repair
  format: numeric
  concept: cache-invalidation
  prompt: An entry filled at second 8 expires after 25 seconds. A hit occurs at second 30. With fixed
    expiry, at which second must the old entry stop being served?
  answer: 33
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: The hit does not restart the timer.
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
  prompt: A value is valid until second 90. Explicit invalidation arrives at second 61. How many seconds
    earlier is reuse stopped?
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
  prompt: A value is valid until second 90. Explicit invalidation arrives at second 61. How many seconds
    earlier is reuse stopped?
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
  reference_answer: Fill at second 10 with lifetime 30 → Change the source at 15 → Reload on the first
    request at or after 40
  difficulty: 2
  stage: apply
---

## Cache expiry {#prediction}
<!-- locator: Cache expiry -->
<!-- concept: cache-invalidation -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: cache-invalidation -->
<!-- short -->

Time to live sets a deadline for reuse after a fill. An explicit invalidation evicts a known outdated entry earlier. When many requests miss together, let one refill and have the others wait.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: cache-invalidation -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Enforce a deadline measured from the last real refresh. A hot entry might otherwise never refresh.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
How long could this particular edit stay hidden?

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

### Compare the outcomes
A result is cached at second 10 with a fixed 30-second lifetime. The source changes at 15. Predict the first fresh read without invalidation.

1. Second 14 → Age 4 → Still current
2. Second 39 → Age 29 → Stale hit
3. Second 40 → Age 30 → Reload

**Watch for this mistake.** Repeated reads can keep a sliding expiry alive forever. Track time since the last source validation.

**Think back.** How long could this particular edit stay hidden?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
