---
slug: hcw-13-caches
title: Caches
objectives:
- What does a cache keep close?
- What is a miss?
concepts:
- hcw-caches
exercises:
- key: trace
  concept: hcw-caches
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read
  - Check the cache
  - Fill it on a miss
  reference_answer: Read → Check the cache → Fill it on a miss
  difficulty: 2
- key: measure
  concept: hcw-caches
  kind: check
  dimension: application
  format: numeric
  prompt: "A value was just read. The next read of it is a hit. Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Recent data is a hit."
  difficulty: 2
- key: repair
  concept: hcw-caches
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Recent data hits"
  difficulty: 2
  format: fix
  lines:
  - "Every read misses"
  - "Recent data hits"
  - The rule still needs a check
  wrong: 0
  fix: "Recent data hits"
  decoys:
  - "The cache is main memory"
  replies:
  - piece: "The cache is main memory"
    note: "An AI says every read misses. Which step fails?"
- key: decision
  concept: hcw-caches
  kind: check
  dimension: application
  prompt: "What is a miss?"
  reference_answer: "a trip to main memory"
  difficulty: 2
  format: blanks
  text: "The answer is {{a trip to main memory}}."
  decoys:
  - "a read from the cache"
  replies:
  - piece: "a read from the cache"
    note: "An AI says every read misses. Which step fails?"
- key: new-case
  concept: hcw-caches
  kind: check
  dimension: application
  format: numeric
  prompt: "A new address, never read. Is the first read a miss? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Nothing is cached yet."
  difficulty: 2
- key: another-trace
  concept: hcw-caches
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A score was just drawn and is drawn again. Which read is that?"
  reference_answer: "A hit"
  difficulty: 2
  options:
  - text: "A hit"
    correct: true
  - text: "A miss"
    note: "An AI says every read misses. Which step fails?"
- key: another-measure
  concept: hcw-caches
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A value was just read. The next read of it is a hit. Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Recent data is a hit."
  difficulty: 2
- key: another-repair
  concept: hcw-caches
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A new address, never read. Is the first read a miss? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Nothing is cached yet."
  difficulty: 2
- key: another-decision
  concept: hcw-caches
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A new address, never read. Is the first read a miss? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Nothing is cached yet."
  difficulty: 2
- key: another-new-case
  concept: hcw-caches
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A new address, never read. Is the first read a miss? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Nothing is cached yet."
  difficulty: 2
- key: count
  concept: hcw-caches
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Just-read value, next read a hit? 1 for yes."
  reference_answer: "Recent data is a hit."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: hcw-caches
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which read is a miss?"
  reference_answer: "A miss fills the cache."
  difficulty: 2
  format: choice
  options:
  - text: "A new address"
    correct: true
  - text: "The one just fetched"
    note: "A miss fills the cache."
- key: elsewhere
  concept: hcw-caches
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A new address, never read. Is the first read a miss? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Nothing is cached yet."
  difficulty: 2
- key: first
  concept: hcw-caches
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A photo was shown and is shown again. Hit or miss?"
  reference_answer: "Recent data is close."
  difficulty: 2
  format: choice
  options:
  - text: "Hit"
    correct: true
  - text: "Miss"
    note: "Recent data is close."
- key: sequence
  concept: hcw-caches
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read
  - Check the cache
  - Fill it on a miss
  reference_answer: Read → Check the cache → Fill it on a miss
  difficulty: 2
  stage: apply
---

## Caches {#prediction}
<!-- locator: Caches -->
<!-- concept: hcw-caches -->
<!-- short -->

An AI says every read goes to main memory. What does a cache change?

### Try it
An AI says every read goes to main memory. What does a cache change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-caches -->
<!-- short -->

A cache keeps recent data close. A hit is served from the cache. A miss goes to main memory and fills the cache.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-caches -->
<!-- short -->

**An AI says every read misses. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Recent data stays close. A miss is the trip to main memory.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which read is a hit: the one just fetched, or a new one?

## Caches {#read}
<!-- locator: Full text -->

**An AI says every read goes to main memory. What does a cache change?** A cache keeps recent data close. A hit is served from the cache. A miss goes to main memory and fills the cache.

1. Read
2. Check the cache
3. Fill it on a miss

**A value was just read. The next read of it is a hit. Answer 1 for yes.** Recent data is a hit.

Recent data stays close. A miss is the trip to main memory.

**What is a miss?** a trip to main memory

### Compare the outcomes
Every read to main memory ignores the cache. The second read of the same value is a hit.

**Watch for this mistake.** An AI says every read misses. Which step fails?

**Think back.** Which read is a hit: the one just fetched, or a new one?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
