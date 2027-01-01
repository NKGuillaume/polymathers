---
slug: systems-24-redundancy-and-failover
title: Redundancy and failover
objectives:
- How can you prove a standby works before a failure?
- What would disprove a successful recovery despite a green health light?
concepts:
- failover-patterns
exercises:
- key: trace
  concept: failover-patterns
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Write a test marker
  - Fence the old primary and promote the standby
  - Read the marker through the normal endpoint
  reference_answer: Write a test marker → Fence the old primary and promote the standby → Read the marker
    through the normal endpoint
  difficulty: 2
- key: measure
  concept: failover-patterns
  kind: check
  dimension: application
  format: numeric
  prompt: A rehearsal loses writes after 09:52 when failure occurs at 10:00. Minutes of data at risk?
  answer: 8
  tolerance: 0
  reference_answer: The last known good write predates failure by eight minutes.
  difficulty: 2
- key: repair
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Connectivity alone cannot prove freshness or write access.
  difficulty: 2
  format: fix
  lines:
  - Declare recovery complete when the standby responds
  - Redundancy provides a spare and failover redirects work to it
  - Measure downtime and the age of missing data against explicit targets
  wrong: 0
  fix: Verify the latest marker and run a write through the normal route
  decoys:
  - Check only whether the new machine accepts connections
  replies:
  - piece: Check only whether the new machine accepts connections
    note: Connectivity alone cannot prove freshness or write access.
- key: decision
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: What would disprove a successful recovery despite a green health light?
  reference_answer: The marker directly tests the promised data.
  difficulty: 2
  format: blanks
  text: My decision is {{A missing committed test marker}}.
  decoys:
  - A different host name
  replies:
  - piece: A different host name
    note: The marker directly tests the promised data.
- key: new-case
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: Detection takes 12 seconds, promotion 20 and routing 8 sequentially. Seconds unavailable?
  reference_answer: Sum all three intervals.
  difficulty: 2
  format: numeric
  answer: 40
  tolerance: 0
- key: another-trace
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: How can you prove a standby works before a failure?
  reference_answer: A running copy can be stale or inaccessible.
  difficulty: 2
  format: choice
  options:
  - text: Rehearse promotion and verify a known recent write
    correct: true
  - text: Count running standby processes
    note: A running copy can be stale or inaccessible.
  case_of: trace
- key: another-measure
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: The last restored event is from minute 36 and the outage starts at minute 40. Minutes exposed?
  reference_answer: Forty minus 36.
  difficulty: 2
  format: numeric
  answer: 4
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: What would disprove a successful recovery despite a green health light?
  reference_answer: The marker directly tests the promised data.
  difficulty: 2
  format: choice
  options:
  - text: A missing committed test marker
    correct: true
  - text: A different host name
    note: The marker directly tests the promised data.
  case_of: repair
- key: another-decision
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: A rehearsal loses writes after 09:52 when failure occurs at 10:00. Minutes of data at risk?
  reference_answer: The last known good write predates failure by eight minutes.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: failover-patterns
  kind: check
  dimension: application
  prompt: The maximum acceptable loss is five minutes. A restored snapshot trails by fourteen minutes. By
    how many minutes did recovery exceed its target?
  reference_answer: Fourteen minus five is nine.
  difficulty: 3
  format: numeric
  answer: 9
  tolerance: 0
  case_of: new-case
- key: count
  concept: failover-patterns
  kind: end_check
  stage: recall
  dimension: recall
  prompt: The last restored event is from minute 36 and the outage starts at minute 40. Minutes exposed?
  reference_answer: Forty minus 36.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{4}}
- key: reason
  concept: failover-patterns
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: What would disprove a successful recovery despite a green health light?
  reference_answer: The marker directly tests the promised data.
  difficulty: 3
  format: choice
  options:
  - text: A missing committed test marker
    correct: true
  - text: A different host name
    note: The marker directly tests the promised data.
- key: elsewhere
  concept: failover-patterns
  kind: end_check
  stage: transfer
  dimension: application
  prompt: The maximum acceptable loss is five minutes. A restored snapshot trails by fourteen minutes. By
    how many minutes did recovery exceed its target?
  reference_answer: Fourteen minus five is nine.
  difficulty: 3
  format: numeric
  answer: 9
  tolerance: 0
- key: first
  concept: failover-patterns
  kind: end_check
  stage: apply
  dimension: application
  prompt: How can you prove a standby works before a failure?
  reference_answer: A running copy can be stale or inaccessible.
  difficulty: 2
  format: choice
  options:
  - text: Rehearse promotion and verify a known recent write
    correct: true
  - text: Count running standby processes
    note: A running copy can be stale or inaccessible.
- key: sequence
  concept: failover-patterns
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write a test marker
  - Fence the old primary and promote the standby
  - Read the marker through the normal endpoint
  reference_answer: Write a test marker → Fence the old primary and promote the standby → Read the marker
    through the normal endpoint
  difficulty: 2
  stage: apply
- key: challenge
  concept: failover-patterns
  kind: check
  dimension: application
  difficulty: 3
  prompt: You promise zero lost confirmations and recovery within 60 seconds. Which rehearsal results demonstrate
    both guarantees for the tested writes?
  reference_answer: A passing rehearsal restores every test write through the normal endpoint and proves that
    writes work again before the deadline.
  format: sort
  groups:
    Passes the drill:
    - All markers read and new write confirmed in 45 seconds
    Fails the drill:
    - One confirmed marker missing after 25 seconds
    - All markers restored after 82 seconds
    Insufficient evidence:
    - Standby answers a ping in 2 seconds
    - Dashboard shows two running machines
- key: retry-challenge
  case_of: challenge
  concept: failover-patterns
  kind: check
  dimension: application
  difficulty: 3
  prompt: The target is one minute. A test spends 15 seconds detecting and 28 switching. Seconds left for
    verification?
  reference_answer: Subtract 43 from the 60-second budget.
  format: numeric
  answer: 17
  tolerance: 0
---

## Redundancy and failover {#prediction}
<!-- locator: Redundancy and failover -->
<!-- concept: failover-patterns -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: failover-patterns -->
<!-- short -->

Redundancy provides a spare and failover redirects work to it. Rehearse in isolation, record a test write, fence the old writer and promote the spare. Measure downtime and the age of missing data against explicit targets.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: failover-patterns -->
<!-- short -->

**How can you prove a standby works before a failure?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Verify the latest marker and run a write through the normal route. Connectivity alone cannot prove freshness or write access.

<!-- task: challenge -->

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
The marker directly tests the promised data.

**Check your result.** Detection takes 12 seconds, promotion 20 and routing 8 sequentially. Seconds unavailable? 40. Sum all three intervals.

## Redundancy and failover {#read}
<!-- locator: Full text -->

**How can you prove a standby works before a failure?** A running copy can be stale or inaccessible.

Redundancy provides a spare and failover redirects work to it. Rehearse in isolation, record a test write, fence the old writer and promote the spare. Measure downtime and the age of missing data against explicit targets.

1. Write a test marker
2. Fence the old primary and promote the standby
3. Read the marker through the normal endpoint

**A rehearsal loses writes after 09:52 when failure occurs at 10:00. Minutes of data at risk?** The last known good write predates failure by eight minutes.

Verify the latest marker and run a write through the normal route. Connectivity alone cannot prove freshness or write access.

**What would disprove a successful recovery despite a green health light?** The marker directly tests the promised data.

**You promise zero lost confirmations and recovery within 60 seconds. Which rehearsal results demonstrate both guarantees for the tested writes?** A passing rehearsal restores every test write through the normal endpoint and proves that writes work again before the deadline.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
