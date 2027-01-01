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
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: Reading an old entry refreshes its position.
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
  concept: systems-eviction
  kind: check
  dimension: application
  prompt: Which sequence separates oldest insertion from oldest use with two slots?
  reference_answer: Reading A again changes recency.
  difficulty: 2
  format: choice
  options:
  - text: A B A C
    correct: true
  - text: A B C
    note: Reading A again changes recency.
  case_of: repair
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

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: systems-eviction -->
<!-- short -->

Eviction frees space when the cache is full. Least recently used removes the entry whose latest access was earliest. A read updates recency even if the value never changes.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-eviction -->
<!-- short -->

**Memory holds two entries. Both remain valid. What forces a removal when a third arrives?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Evict the one with the oldest last access. Reading an old entry refreshes its position.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Reading A again changes recency.

**Check your result.** A capacity-three cache sees five distinct keys once. Count removals. 2. The first three fill available space.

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

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
