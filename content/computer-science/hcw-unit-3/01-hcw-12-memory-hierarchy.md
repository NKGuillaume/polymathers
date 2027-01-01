---
slug: hcw-12-memory-hierarchy
title: The memory hierarchy
objectives:
- What is fast and small?
- What is slow and large?
concepts:
- hcw-hierarchy
exercises:
- key: trace
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the stores
  - Rank them by speed
  - Rank them by size
  reference_answer: Name the stores → Rank them by speed → Rank them by size
  difficulty: 2
- key: measure
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: numeric
  prompt: "How many steps from register to disk in this list of 4?"
  answer: 3
  tolerance: 0
  reference_answer: "Register, cache, memory, disk is three steps down."
  difficulty: 2
- key: repair
  concept: hcw-hierarchy
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Closer is faster and smaller"
  difficulty: 2
  format: fix
  lines:
  - "All memory is the same speed"
  - "Closer is faster and smaller"
  - The rule still needs a check
  wrong: 0
  fix: "Closer is faster and smaller"
  decoys:
  - "Disk is the fastest"
  replies:
  - piece: "Disk is the fastest"
    note: "An AI treats disk and registers as the same speed. Which step fails?"
- key: decision
  concept: hcw-hierarchy
  kind: check
  dimension: application
  prompt: "Which is fastest?"
  reference_answer: "registers"
  difficulty: 2
  format: blanks
  text: "The answer is {{registers}}."
  decoys:
  - "disk"
  replies:
  - piece: "disk"
    note: "An AI treats disk and registers as the same speed. Which step fails?"
- key: new-case
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: numeric
  prompt: "Which is largest?"
  answer: 1
  tolerance: 0
  reference_answer: "Disk is the largest. Answer 1 for disk."
  difficulty: 2
- key: another-trace
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A score the processor needs this instruction. Where should it live?"
  reference_answer: "A register"
  difficulty: 2
  options:
  - text: "A register"
    correct: true
  - text: "Disk"
    note: "An AI treats disk and registers as the same speed. Which step fails?"
- key: another-measure
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many steps from register to disk in this list of 4?"
  answer: 3
  tolerance: 0
  reference_answer: "Register, cache, memory, disk is three steps down."
  difficulty: 2
- key: another-repair
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Which is largest?"
  answer: 1
  tolerance: 0
  reference_answer: "Disk is the largest. Answer 1 for disk."
  difficulty: 2
- key: another-decision
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Which is largest?"
  answer: 1
  tolerance: 0
  reference_answer: "Disk is the largest. Answer 1 for disk."
  difficulty: 2
- key: another-new-case
  concept: hcw-hierarchy
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Which is largest?"
  answer: 1
  tolerance: 0
  reference_answer: "Disk is the largest. Answer 1 for disk."
  difficulty: 2
- key: count
  concept: hcw-hierarchy
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Steps from register to disk?"
  reference_answer: "Register, cache, memory, disk is three steps down."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: hcw-hierarchy
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is fastest and smallest?"
  reference_answer: "Closer is faster and smaller."
  difficulty: 2
  format: choice
  options:
  - text: "Registers"
    correct: true
  - text: "Disk"
    note: "Closer is faster and smaller."
- key: elsewhere
  concept: hcw-hierarchy
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Which is largest?"
  answer: 1
  tolerance: 0
  reference_answer: "Disk is the largest. Answer 1 for disk."
  difficulty: 2
- key: first
  concept: hcw-hierarchy
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A photo library of a million pictures. Which store fits it?"
  reference_answer: "Disk is large and slow."
  difficulty: 2
  format: choice
  options:
  - text: "Disk"
    correct: true
  - text: "Registers"
    note: "Disk is large and slow."
- key: sequence
  concept: hcw-hierarchy
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the stores
  - Rank them by speed
  - Rank them by size
  reference_answer: Name the stores → Rank them by speed → Rank them by size
  difficulty: 2
  stage: apply
---

## The memory hierarchy {#prediction}
<!-- locator: The memory hierarchy -->
<!-- concept: hcw-hierarchy -->
<!-- short -->

An AI says all memory is the same speed. What is faster than main memory, and smaller?

### Try it
An AI says all memory is the same speed. What is faster than main memory, and smaller?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-hierarchy -->
<!-- short -->

Registers are fastest and smallest. Cache is next. Main memory is larger and slower. Disk is largest and slowest.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-hierarchy -->
<!-- short -->

**An AI treats disk and registers as the same speed. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Closer is faster and smaller. The hierarchy is that trade.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which store would you use for one number the processor needs right now?

## The memory hierarchy {#read}
<!-- locator: Full text -->

**An AI says all memory is the same speed. What is faster than main memory, and smaller?** Registers are fastest and smallest. Cache is next. Main memory is larger and slower. Disk is largest and slowest.

1. Name the stores
2. Rank them by speed
3. Rank them by size

**How many steps from register to disk in this list of 4?** Register, cache, memory, disk is three steps down.

Closer is faster and smaller. The hierarchy is that trade.

**Which is fastest?** registers

### Compare the outcomes
Registers and disk are not the same. One is tiny and instant. One is huge and slow.

**Watch for this mistake.** An AI treats disk and registers as the same speed. Which step fails?

**Think back.** Which store would you use for one number the processor needs right now?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
