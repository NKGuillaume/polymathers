---
slug: hcw-14-locality
title: Locality
objectives:
- Why does order matter?
- What does jumping around cost?
concepts:
- hcw-locality
exercises:
- key: trace
  concept: hcw-locality
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the access order
  - Ask if the next item is nearby
  - Count the misses
  reference_answer: Name the access order → Ask if the next item is nearby → Count the misses
  difficulty: 2
- key: measure
  concept: hcw-locality
  kind: check
  dimension: application
  format: numeric
  prompt: "Walking 4 items in order after one fetch. How many extra misses if the line held all 4?"
  answer: 0
  tolerance: 0
  reference_answer: "One fetch covers the line."
  difficulty: 2
- key: repair
  concept: hcw-locality
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Order decides the hits"
  difficulty: 2
  format: fix
  lines:
  - "Order cannot change the time"
  - "Order decides the hits"
  - The rule still needs a check
  wrong: 0
  fix: "Order decides the hits"
  decoys:
  - "Jumping is free"
  replies:
  - piece: "Jumping is free"
    note: "An AI says the swap cannot change the time. Which step fails?"
- key: decision
  concept: hcw-locality
  kind: check
  dimension: application
  prompt: "What does walking in order do?"
  reference_answer: "hits the cache"
  difficulty: 2
  format: blanks
  text: "The answer is {{hits the cache}}."
  decoys:
  - "misses every time"
  replies:
  - piece: "misses every time"
    note: "An AI says the swap cannot change the time. Which step fails?"
- key: new-case
  concept: hcw-locality
  kind: check
  dimension: application
  format: numeric
  prompt: "Jumping to 4 far items. How many misses?"
  answer: 4
  tolerance: 0
  reference_answer: "Each jump misses."
  difficulty: 2
- key: another-trace
  concept: hcw-locality
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Someone swaps two loops and drawing slows tenfold. Which access pattern is the slow one?"
  reference_answer: "Jumping around"
  difficulty: 2
  options:
  - text: "Jumping around"
    correct: true
  - text: "Walking in order"
    note: "An AI says the swap cannot change the time. Which step fails?"
- key: another-measure
  concept: hcw-locality
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Walking 4 items in order after one fetch. How many extra misses if the line held all 4?"
  answer: 0
  tolerance: 0
  reference_answer: "One fetch covers the line."
  difficulty: 2
- key: another-repair
  concept: hcw-locality
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Jumping to 4 far items. How many misses?"
  answer: 4
  tolerance: 0
  reference_answer: "Each jump misses."
  difficulty: 2
- key: another-decision
  concept: hcw-locality
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Jumping to 4 far items. How many misses?"
  answer: 4
  tolerance: 0
  reference_answer: "Each jump misses."
  difficulty: 2
- key: another-new-case
  concept: hcw-locality
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Jumping to 4 far items. How many misses?"
  answer: 4
  tolerance: 0
  reference_answer: "Each jump misses."
  difficulty: 2
- key: count
  concept: hcw-locality
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Extra misses if the line held all 4?"
  reference_answer: "One fetch covers the line."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-locality
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which pattern is fast?"
  reference_answer: "Nearby data came with the last fetch."
  difficulty: 2
  format: choice
  options:
  - text: "Walking in order"
    correct: true
  - text: "Jumping around"
    note: "Nearby data came with the last fetch."
- key: elsewhere
  concept: hcw-locality
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Jumping to 4 far items. How many misses?"
  answer: 4
  tolerance: 0
  reference_answer: "Each jump misses."
  difficulty: 2
- key: first
  concept: hcw-locality
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A loop reads every 100th pixel. What does that do to the cache?"
  reference_answer: "The next pixel was not fetched."
  difficulty: 2
  format: choice
  options:
  - text: "Misses"
    correct: true
  - text: "Hits"
    note: "The next pixel was not fetched."
- key: sequence
  concept: hcw-locality
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the access order
  - Ask if the next item is nearby
  - Count the misses
  reference_answer: Name the access order → Ask if the next item is nearby → Count the misses
  difficulty: 2
  stage: apply
---

## Locality {#prediction}
<!-- locator: Locality -->
<!-- concept: hcw-locality -->
<!-- short -->

An AI swaps two loops and the screen takes ten times longer. What did the swap do to the cache?

### Try it
An AI swaps two loops and the screen takes ten times longer. What did the swap do to the cache?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-locality -->
<!-- short -->

Walking data in order hits the cache, because the next item was fetched with the last. Jumping around misses.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-locality -->
<!-- short -->

**An AI says the swap cannot change the time. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Order is the hit. A jump is a miss.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which loop walks in order, and which jumps?

## Locality {#read}
<!-- locator: Full text -->

**An AI swaps two loops and the screen takes ten times longer. What did the swap do to the cache?** Walking data in order hits the cache, because the next item was fetched with the last. Jumping around misses.

1. Name the access order
2. Ask if the next item is nearby
3. Count the misses

**Walking 4 items in order after one fetch. How many extra misses if the line held all 4?** One fetch covers the line.

Order is the hit. A jump is a miss.

**What does walking in order do?** hits the cache

### Compare the outcomes
The work is the same. The order changed. Jumping misses. Walking hits.

**Watch for this mistake.** An AI says the swap cannot change the time. Which step fails?

**Think back.** Which loop walks in order, and which jumps?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
