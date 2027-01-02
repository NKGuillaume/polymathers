---
slug: os-08-race-conditions
title: Race conditions
objectives:
- What order is missing?
- What can be lost?
concepts:
- os-races
exercises:
- key: trace
  concept: os-races
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Both read the value
  - Both add one
  - Both write, and one wins
  reference_answer: Both read the value → Both add one → Both write, and one wins
  difficulty: 2
- key: measure
  concept: os-races
  kind: check
  dimension: application
  format: numeric
  prompt: "Both read 0 and both write 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "One add is lost."
  difficulty: 2
- key: repair
  concept: os-races
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Unordered writes lose an update"
  difficulty: 2
  format: fix
  lines:
  - "Adds cannot be lost"
  - "Unordered writes lose an update"
  - The rule still needs a check
  wrong: 0
  fix: "Unordered writes lose an update"
  decoys:
  - "A race needs a lock"
  replies:
  - piece: "A race needs a lock"
    note: "An AI says the adds cannot be lost. Which step fails?"
- key: decision
  concept: os-races
  kind: check
  dimension: application
  prompt: "What is a race?"
  reference_answer: "updates with no order"
  difficulty: 2
  format: blanks
  text: "The answer is {{updates with no order}}."
  decoys:
  - "a slow thread"
  replies:
  - piece: "a slow thread"
    note: "An AI says the adds cannot be lost. Which step fails?"
- key: new-case
  concept: os-races
  kind: check
  dimension: application
  format: numeric
  prompt: "One thread reads, adds, writes, then the other. What is stored from 0?"
  answer: 2
  tolerance: 0
  reference_answer: "Order keeps both."
  difficulty: 2
- key: another-trace
  concept: os-races
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Two people send at the same moment and one message is lost. What was missing?"
  reference_answer: "An order between the updates"
  difficulty: 2
  options:
  - text: "An order between the updates"
    correct: true
  - text: "A faster processor"
    note: "An AI says the adds cannot be lost. Which step fails?"
- key: another-measure
  concept: os-races
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Both read 0 and both write 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "One add is lost."
  difficulty: 2
- key: another-repair
  concept: os-races
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One thread reads, adds, writes, then the other. What is stored from 0?"
  answer: 2
  tolerance: 0
  reference_answer: "Order keeps both."
  difficulty: 2
- key: another-decision
  concept: os-races
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One thread reads, adds, writes, then the other. What is stored from 0?"
  answer: 2
  tolerance: 0
  reference_answer: "Order keeps both."
  difficulty: 2
- key: another-new-case
  concept: os-races
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One thread reads, adds, writes, then the other. What is stored from 0?"
  answer: 2
  tolerance: 0
  reference_answer: "Order keeps both."
  difficulty: 2
- key: count
  concept: os-races
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Both write 1. What is stored?"
  reference_answer: "One add is lost."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-races
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which loses an update?"
  reference_answer: "The second write overwrites."
  difficulty: 2
  format: choice
  options:
  - text: "Both write after both read"
    correct: true
  - text: "One finishes before the other starts"
    note: "The second write overwrites."
- key: elsewhere
  concept: os-races
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One thread reads, adds, writes, then the other. What is stored from 0?"
  answer: 2
  tolerance: 0
  reference_answer: "Order keeps both."
  difficulty: 2
- key: first
  concept: os-races
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A counter starts at 5. Two threads both read 5 and both write 6. What is stored?"
  reference_answer: "One add is lost."
  difficulty: 2
  format: choice
  options:
  - text: "6"
    correct: true
  - text: "7"
    note: "One add is lost."
- key: sequence
  concept: os-races
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Both read the value
  - Both add one
  - Both write, and one wins
  reference_answer: Both read the value → Both add one → Both write, and one wins
  difficulty: 2
  stage: apply
---

## Race conditions {#prediction}
<!-- locator: Race conditions -->
<!-- concept: os-races -->
<!-- short -->

An AI says two threads adding 1 to a counter always get 2. When do they get 1?

### Try it
An AI says two threads adding 1 to a counter always get 2. When do they get 1?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-races -->
<!-- short -->

A race is two threads updating shared data with no order between them. Both read 0, both write 1, and one add is lost.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-races -->
<!-- short -->

**An AI says the adds cannot be lost. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
No order between the updates. One write overwrites the other.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which order keeps both adds?

## Race conditions {#read}
<!-- locator: Full text -->

**An AI says two threads adding 1 to a counter always get 2. When do they get 1?** A race is two threads updating shared data with no order between them. Both read 0, both write 1, and one add is lost.

1. Both read the value
2. Both add one
3. Both write, and one wins

**Both read 0 and both write 1. What is stored?** One add is lost.

No order between the updates. One write overwrites the other.

**What is a race?** updates with no order

### Compare the outcomes
Always 2 assumes an order. With no order, both write 1 and one add is gone.

**Watch for this mistake.** An AI says the adds cannot be lost. Which step fails?

**Think back.** Which order keeps both adds?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
