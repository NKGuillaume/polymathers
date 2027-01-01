---
slug: systems-12-cache-eviction
title: Cache eviction
objectives:
- Memory holds two entries. Both remain valid. What forces a removal when a third arrives?
- Which sequence separates oldest insertion from oldest use with two slots?
concepts:
- systems-eviction
exercises:
- key: trace
  concept: systems-eviction
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Fill A then B.
  items:
  - Fill A then B
  - Read A again
  - Insert C and evict B
  reference_answer: Fill A then B → Read A again → Insert C and evict B
  difficulty: 2
- key: measure
  concept: systems-eviction
  kind: check
  dimension: application
  format: numeric
  prompt: An empty two-slot LRU cache sees A, B, A, C, A. How many hits?
  answer: 2
  tolerance: 0
  reference_answer: Both later visits to A hit.
  difficulty: 2
- key: repair
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Reading an old entry refreshes its position.
  difficulty: 2
  format: fix
  lines:
  - Evict the earliest inserted entry under LRU
  - Eviction frees space when the cache is full
  - A read updates recency even if the value never changes
  wrong: 0
  fix: Evict the one with the oldest last access
  decoys:
  - Choose the entry with the fewest total hits
  replies:
  - piece: Choose the entry with the fewest total hits
    note: Reading an old entry refreshes its position. A may have a thousand old reads while B was read
      one second ago. Total hits and last access answer different questions.
- key: decision
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: Which sequence separates oldest insertion from oldest use with two slots?
  reference_answer: Reading A again changes recency.
  difficulty: 2
  format: blanks
  text: My decision is {{A B A C}}.
  decoys:
  - A B C
  replies:
  - piece: A B C
    note: Reading A again changes recency.
- key: new-case
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: A capacity-three cache sees five distinct keys once. Count removals.
  reference_answer: The first three fill available space.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: another-trace
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: Memory holds two entries. Both remain valid. What forces a removal when a third arrives?
  reference_answer: Even fresh values can compete for space.
  difficulty: 2
  format: choice
  options:
  - text: Capacity
    correct: true
  - text: Expiry alone
    note: Even fresh values can compete for space.
  case_of: trace
- key: another-measure
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: A one-slot cache sees A A B A. Count misses.
  reference_answer: Only the second A hits.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-eviction
  prompt: A two-slot LRU cache holds keys 1 then 2. Read key 1 five times and key 2 once after that. Inserting
    key 3 evicts which key?
  answer: 1
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: The last read of 2 is more recent than every read of 1.
- key: another-decision
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: An empty two-slot LRU cache sees A, B, A, C, A. How many hits?
  reference_answer: Both later visits to A hit.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: A two-entry LRU cache sees A, B, A, C, B, D starting empty. Count evictions.
  reference_answer: C removes B, B removes A and D removes C.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-eviction
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A one-slot cache sees A A B A. Count misses.
  reference_answer: Only the second A hits.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{3}}
- key: reason
  concept: systems-eviction
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which sequence separates oldest insertion from oldest use with two slots?
  reference_answer: Reading A again changes recency.
  difficulty: 3
  format: choice
  options:
  - text: A B A C
    correct: true
  - text: A B C
    note: Reading A again changes recency.
- key: elsewhere
  concept: systems-eviction
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A two-entry LRU cache sees A, B, A, C, B, D starting empty. Count evictions.
  reference_answer: C removes B, B removes A and D removes C.
  difficulty: 3
  format: numeric
  answer: 3
  tolerance: 0
- key: first
  concept: systems-eviction
  kind: end_check
  stage: apply
  dimension: application
  prompt: Memory holds two entries. Both remain valid. What forces a removal when a third arrives?
  reference_answer: Even fresh values can compete for space.
  difficulty: 2
  format: choice
  options:
  - text: Capacity
    correct: true
  - text: Expiry alone
    note: Even fresh values can compete for space.
- key: sequence
  concept: systems-eviction
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Fill A then B
  - Read A again
  - Insert C and evict B
  reference_answer: Fill A then B → Read A again → Insert C and evict B
  difficulty: 2
  stage: apply
---

## Cache eviction {#prediction}
<!-- locator: Cache eviction -->
<!-- concept: systems-eviction -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-eviction -->
<!-- short -->

Eviction frees space when the cache is full. Least recently used removes the entry whose latest access was earliest. A read updates recency even if the value never changes.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-eviction -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Evict the one with the oldest last access. Reading an old entry refreshes its position.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which event can change the eviction victim without changing any cached value?

## Cache eviction {#read}
<!-- locator: Full text -->

**Memory holds two entries. Both remain valid. What forces a removal when a third arrives?** Even fresh values can compete for space.

Eviction frees space when the cache is full. Least recently used removes the entry whose latest access was earliest. A read updates recency even if the value never changes.

1. Fill A then B
2. Read A again
3. Insert C and evict B

**An empty two-slot LRU cache sees A, B, A, C, A. How many hits?** Both later visits to A hit.

Evict the one with the oldest last access. Reading an old entry refreshes its position.

**Which sequence separates oldest insertion from oldest use with two slots?** Reading A again changes recency.

### Compare the outcomes
A two-entry cache holds A then B, oldest first. Touch one key before inserting C. Which entry leaves under least recently used eviction?

1. No touch → A then B → Evict A
2. Read A → B then A → Evict B
3. Read B → A then B → Evict A

**Watch for this mistake.** A may have a thousand old reads while B was read one second ago. Total hits and last access answer different questions.

**Think back.** Which event can change the eviction victim without changing any cached value?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
