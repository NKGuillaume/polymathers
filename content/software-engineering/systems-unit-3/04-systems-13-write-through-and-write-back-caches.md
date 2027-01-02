---
slug: systems-13-write-through-and-write-back-caches
title: Write-through and write-back caches
objectives:
- A successful write lives only in volatile cache memory. What does a sudden power loss risk?
- Which test exposes an unsafe early acknowledgement?
concepts:
- cache-update-strategies
exercises:
- key: trace
  concept: cache-update-strategies
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Update memory.
  items:
  - Update memory
  - Confirm before storage finishes
  - Flush the dirty entry later
  reference_answer: Update memory → Confirm before storage finishes → Flush the dirty entry later
  difficulty: 2
- key: measure
  concept: cache-update-strategies
  kind: check
  dimension: application
  format: numeric
  prompt: A write-through path spends 3 ms on cache then 17 ms on storage. Total sequential ms?
  answer: 20
  tolerance: 0
  reference_answer: Both stages finish before acknowledgement.
  difficulty: 2
- key: repair
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: A crash can discard every unflushed change.
  difficulty: 2
  format: fix
  lines:
  - Write-through waits for backing storage before confirming success
  - Promise durability after updating volatile RAM alone
  - Faster acknowledgement transfers risk to the pending data unless it is durably logged
  wrong: 1
  fix: Wait for a durable write before promising persistence
  decoys:
  - Confirm as soon as the write joins an in-memory list
  replies:
  - piece: Confirm as soon as the write joins an in-memory list
    note: A crash can discard every unflushed change. An in-memory pending list disappears with the process.
      Identify what a replacement worker can actually recover.
- key: decision
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Which test exposes an unsafe early acknowledgement?
  reference_answer: Only recovery shows what persisted.
  difficulty: 2
  format: blanks
  text: My decision is {{Crash before flush and inspect recovery}}.
  decoys:
  - Read memory before the crash
  replies:
  - piece: Read memory before the crash
    note: Only recovery shows what persisted.
- key: new-case
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Twenty distinct dirty records await storage. Twelve flush. How many remain at risk with volatile
    memory?
  reference_answer: Eight have no durable copy.
  difficulty: 2
  format: numeric
  answer: 8
  tolerance: 0
- key: another-trace
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: A successful write lives only in volatile cache memory. What does a sudden power loss risk?
  reference_answer: The backing store has no copy yet.
  difficulty: 2
  format: choice
  options:
  - text: Losing an acknowledged change
    correct: true
  - text: Only slower future reads
    note: The backing store has no copy yet.
  case_of: trace
- key: another-measure
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: A volatile buffer has 15 dirty entries. Five reach disk before a crash. Count entries still
    at risk.
  reference_answer: The other ten were never flushed.
  difficulty: 2
  format: numeric
  answer: 10
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: cache-update-strategies
  prompt: Ten distinct updates are acknowledged. Seven are durable and three exist only in worker memory.
    A crash erases memory. How many updates are lost?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Only the durable seven survive.
- key: another-decision
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: A write-through path spends 3 ms on cache then 17 ms on storage. Total sequential ms?
  reference_answer: Both stages finish before acknowledgement.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: A write-back buffer combines 18 edits to one entry into one durable update. How many storage
    operations are saved compared with one per edit?
  reference_answer: Eighteen writes become one.
  difficulty: 3
  format: numeric
  answer: 17
  tolerance: 0
  case_of: new-case
- key: count
  concept: cache-update-strategies
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A volatile buffer has 15 dirty entries. Five reach disk before a crash. Count entries still
    at risk.
  reference_answer: The other ten were never flushed.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{10}}
- key: reason
  concept: cache-update-strategies
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which test exposes an unsafe early acknowledgement?
  reference_answer: Only recovery shows what persisted.
  difficulty: 3
  format: choice
  options:
  - text: Read memory before the crash
    note: Only recovery shows what persisted.
  - text: Crash before flush and inspect recovery
    correct: true
- key: elsewhere
  concept: cache-update-strategies
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A write-back buffer combines 18 edits to one entry into one durable update. How many storage
    operations are saved compared with one per edit?
  reference_answer: Eighteen writes become one.
  difficulty: 3
  format: numeric
  answer: 17
  tolerance: 0
- key: first
  concept: cache-update-strategies
  kind: end_check
  stage: apply
  dimension: application
  prompt: A successful write lives only in volatile cache memory. What does a sudden power loss risk?
  reference_answer: The backing store has no copy yet.
  difficulty: 2
  format: choice
  options:
  - text: Losing an acknowledged change
    correct: true
  - text: Only slower future reads
    note: The backing store has no copy yet.
- key: sequence
  concept: cache-update-strategies
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Update memory
  - Confirm before storage finishes
  - Flush the dirty entry later
  reference_answer: Update memory → Confirm before storage finishes → Flush the dirty entry later
  difficulty: 2
  stage: apply
---

## Write-through and write-back caches {#prediction}
<!-- locator: Write-through and write-back caches -->
<!-- concept: cache-update-strategies -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: cache-update-strategies -->
<!-- short -->

Write-through waits for backing storage before confirming success. Write-back can acknowledge a dirty cache entry and flush later. Faster acknowledgement transfers risk to the pending data unless it is durably logged.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: cache-update-strategies -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Wait for a durable write before promising persistence. A crash can discard every unflushed change.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you measure before promising both durability and a fast acknowledgement?

## Write-through and write-back caches {#read}
<!-- locator: Full text -->

**A successful write lives only in volatile cache memory. What does a sudden power loss risk?** The backing store has no copy yet.

Write-through waits for backing storage before confirming success. Write-back can acknowledge a dirty cache entry and flush later. Faster acknowledgement transfers risk to the pending data unless it is durably logged.

1. Update memory
2. Confirm before storage finishes
3. Flush the dirty entry later

**A write-through path spends 3 ms on cache then 17 ms on storage. Total sequential ms?** Both stages finish before acknowledgement.

Wait for a durable write before promising persistence. A crash can discard every unflushed change.

**Which test exposes an unsafe early acknowledgement?** Only recovery shows what persisted.

### Compare the outcomes
A worker crashes after acknowledging an edit. The only surviving data is in durable storage. Which revision survives?

1. Before edit → Disk holds 4 → Read 4
2. RAM only → Confirm 5 → Recover 4
3. Disk committed → Confirm 5 → Recover 5

**Watch for this mistake.** An in-memory pending list disappears with the process. Identify what a replacement worker can actually recover.

**Think back.** What would you measure before promising both durability and a fast acknowledgement?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
