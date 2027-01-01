---
slug: os-11-semaphores
title: Semaphores
objectives:
- What does the count mean?
- What happens at zero?
concepts:
- os-semaphores
exercises:
- key: trace
  concept: os-semaphores
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Set the count
  - A thread takes one
  - At zero the next waits
  reference_answer: Set the count → A thread takes one → At zero the next waits
  difficulty: 2
- key: measure
  concept: os-semaphores
  kind: check
  dimension: application
  format: numeric
  prompt: "Count is 2. How many threads can proceed before a wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two, then zero."
  difficulty: 2
- key: repair
  concept: os-semaphores
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A count can be more than one"
  difficulty: 2
  format: fix
  lines:
  - "A semaphore is only a lock"
  - "A count can be more than one"
  - The rule still needs a check
  wrong: 0
  fix: "A count can be more than one"
  decoys:
  - "Zero lets everyone in"
  replies:
  - piece: "Zero lets everyone in"
    note: "An AI says a semaphore is only a lock. Which step fails?"
- key: decision
  concept: os-semaphores
  kind: check
  dimension: application
  prompt: "What happens at zero?"
  reference_answer: "the next thread waits"
  difficulty: 2
  format: blanks
  text: "The answer is {{the next thread waits}}."
  decoys:
  - "everyone proceeds"
  replies:
  - piece: "everyone proceeds"
    note: "An AI says a semaphore is only a lock. Which step fails?"
- key: new-case
  concept: os-semaphores
  kind: check
  dimension: application
  format: numeric
  prompt: "Count is 1. How many can proceed?"
  answer: 1
  tolerance: 0
  reference_answer: "That is a lock."
  difficulty: 2
- key: another-trace
  concept: os-semaphores
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A pool has 4 connections. What count lets 4 threads use them?"
  reference_answer: "4"
  difficulty: 2
  options:
  - text: "4"
    correct: true
  - text: "1"
    note: "An AI says a semaphore is only a lock. Which step fails?"
- key: another-measure
  concept: os-semaphores
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Count is 2. How many threads can proceed before a wait?"
  answer: 2
  tolerance: 0
  reference_answer: "Two, then zero."
  difficulty: 2
- key: another-repair
  concept: os-semaphores
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Count is 1. How many can proceed?"
  answer: 1
  tolerance: 0
  reference_answer: "That is a lock."
  difficulty: 2
- key: another-decision
  concept: os-semaphores
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Count is 1. How many can proceed?"
  answer: 1
  tolerance: 0
  reference_answer: "That is a lock."
  difficulty: 2
- key: another-new-case
  concept: os-semaphores
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Count is 1. How many can proceed?"
  answer: 1
  tolerance: 0
  reference_answer: "That is a lock."
  difficulty: 2
- key: count
  concept: os-semaphores
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Count 2. How many proceed?"
  reference_answer: "Two, then zero."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: os-semaphores
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which lets three threads in?"
  reference_answer: "A lock is a count of one."
  difficulty: 2
  format: choice
  options:
  - text: "A semaphore of 3"
    correct: true
  - text: "A lock"
    note: "A lock is a count of one."
- key: elsewhere
  concept: os-semaphores
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Count is 1. How many can proceed?"
  answer: 1
  tolerance: 0
  reference_answer: "That is a lock."
  difficulty: 2
- key: first
  concept: os-semaphores
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Count is 0. What does the next thread do?"
  reference_answer: "Zero means wait."
  difficulty: 2
  format: choice
  options:
  - text: "Waits"
    correct: true
  - text: "Proceeds"
    note: "Zero means wait."
- key: sequence
  concept: os-semaphores
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Set the count
  - A thread takes one
  - At zero the next waits
  reference_answer: Set the count → A thread takes one → At zero the next waits
  difficulty: 2
  stage: apply
---

## Semaphores {#prediction}
<!-- locator: Semaphores -->
<!-- concept: os-semaphores -->
<!-- short -->

An AI says a semaphore is a lock. What can a count do that a lock cannot?

### Try it
An AI says a semaphore is a lock. What can a count do that a lock cannot?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-semaphores -->
<!-- short -->

A semaphore counts how many threads may proceed. At zero, the next one waits. A lock is a semaphore of one.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-semaphores -->
<!-- short -->

**An AI says a semaphore is only a lock. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A count above one lets more than one through. A lock cannot.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What count lets exactly three threads in?

## Semaphores {#read}
<!-- locator: Full text -->

**An AI says a semaphore is a lock. What can a count do that a lock cannot?** A semaphore counts how many threads may proceed. At zero, the next one waits. A lock is a semaphore of one.

1. Set the count
2. A thread takes one
3. At zero the next waits

**Count is 2. How many threads can proceed before a wait?** Two, then zero.

A count above one lets more than one through. A lock cannot.

**What happens at zero?** the next thread waits

### Compare the outcomes
Calling it a lock misses the count. A count of 4 is not a lock.

**Watch for this mistake.** An AI says a semaphore is only a lock. Which step fails?

**Think back.** What count lets exactly three threads in?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
