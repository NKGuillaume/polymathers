---
slug: os-12-deadlock
title: Deadlock
objectives:
- Who holds what?
- What would break the cycle?
concepts:
- os-deadlock
exercises:
- key: trace
  concept: os-deadlock
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name what each holds
  - Name what each wants
  - Find the cycle
  reference_answer: Name what each holds → Name what each wants → Find the cycle
  difficulty: 2
- key: measure
  concept: os-deadlock
  kind: check
  dimension: application
  format: numeric
  prompt: "Two threads, each holding the other's lock. How many can proceed?"
  answer: 0
  tolerance: 0
  reference_answer: "Neither can."
  difficulty: 2
- key: repair
  concept: os-deadlock
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "They are deadlocked"
  difficulty: 2
  format: fix
  lines:
  - "They are slow"
  - "They are deadlocked"
  - The rule still needs a check
  wrong: 0
  fix: "They are deadlocked"
  decoys:
  - "One more core fixes it"
  replies:
  - piece: "One more core fixes it"
    note: "An AI calls it slowness. Which step fails?"
- key: decision
  concept: os-deadlock
  kind: check
  dimension: application
  prompt: "What is deadlock?"
  reference_answer: "each holds what the other needs"
  difficulty: 2
  format: blanks
  text: "The answer is {{each holds what the other needs}}."
  decoys:
  - "a slow thread"
  replies:
  - piece: "a slow thread"
    note: "An AI calls it slowness. Which step fails?"
- key: new-case
  concept: os-deadlock
  kind: check
  dimension: application
  format: numeric
  prompt: "One thread releases. How many can then proceed?"
  answer: 2
  tolerance: 0
  reference_answer: "The cycle breaks."
  difficulty: 2
- key: another-trace
  concept: os-deadlock
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Thread A holds the file lock and wants the network lock. Thread B holds the network lock and wants the file lock. What is this?"
  reference_answer: "Deadlock"
  difficulty: 2
  options:
  - text: "Deadlock"
    correct: true
  - text: "A race"
    note: "An AI calls it slowness. Which step fails?"
- key: another-measure
  concept: os-deadlock
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two threads, each holding the other's lock. How many can proceed?"
  answer: 0
  tolerance: 0
  reference_answer: "Neither can."
  difficulty: 2
- key: another-repair
  concept: os-deadlock
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One thread releases. How many can then proceed?"
  answer: 2
  tolerance: 0
  reference_answer: "The cycle breaks."
  difficulty: 2
- key: another-decision
  concept: os-deadlock
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One thread releases. How many can then proceed?"
  answer: 2
  tolerance: 0
  reference_answer: "The cycle breaks."
  difficulty: 2
- key: another-new-case
  concept: os-deadlock
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One thread releases. How many can then proceed?"
  answer: 2
  tolerance: 0
  reference_answer: "The cycle breaks."
  difficulty: 2
- key: count
  concept: os-deadlock
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many can proceed?"
  reference_answer: "Neither can."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-deadlock
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which breaks a deadlock?"
  reference_answer: "The cycle is the hold."
  difficulty: 2
  format: choice
  options:
  - text: "One thread releases"
    correct: true
  - text: "A faster core"
    note: "The cycle is the hold."
- key: elsewhere
  concept: os-deadlock
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One thread releases. How many can then proceed?"
  answer: 2
  tolerance: 0
  reference_answer: "The cycle breaks."
  difficulty: 2
- key: first
  concept: os-deadlock
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Three threads in a cycle of locks. How many proceed?"
  reference_answer: "A cycle proceeds nowhere."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "3"
    note: "A cycle proceeds nowhere."
- key: sequence
  concept: os-deadlock
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name what each holds
  - Name what each wants
  - Find the cycle
  reference_answer: Name what each holds → Name what each wants → Find the cycle
  difficulty: 2
  stage: apply
---

## Deadlock {#prediction}
<!-- locator: Deadlock -->
<!-- concept: os-deadlock -->
<!-- short -->

An AI says two threads are slow. They each hold what the other needs. What is that?

### Try it
An AI says two threads are slow. They each hold what the other needs. What is that?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-deadlock -->
<!-- short -->

Deadlock is two threads each holding what the other needs. Neither can proceed. Slow is the wrong word.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-deadlock -->
<!-- short -->

**An AI calls it slowness. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A cycle of holds. Neither releases.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What one release would break it?

## Deadlock {#read}
<!-- locator: Full text -->

**An AI says two threads are slow. They each hold what the other needs. What is that?** Deadlock is two threads each holding what the other needs. Neither can proceed. Slow is the wrong word.

1. Name what each holds
2. Name what each wants
3. Find the cycle

**Two threads, each holding the other's lock. How many can proceed?** Neither can.

A cycle of holds. Neither releases.

**What is deadlock?** each holds what the other needs

### Compare the outcomes
Slow would finish. Deadlock does not. Each holds what the other needs.

**Watch for this mistake.** An AI calls it slowness. Which step fails?

**Think back.** What one release would break it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
