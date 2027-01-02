---
slug: os-10-condition-variables
title: Condition variables
objectives:
- What does a thread wait for?
- Who wakes it?
concepts:
- os-condvar
exercises:
- key: trace
  concept: os-condvar
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Check the condition
  - Wait on the variable
  - Another thread signals
  reference_answer: Check the condition → Wait on the variable → Another thread signals
  difficulty: 2
- key: measure
  concept: os-condvar
  kind: check
  dimension: application
  format: numeric
  prompt: "A thread waits and nobody signals. Does it run? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No signal, no wake."
  difficulty: 2
- key: repair
  concept: os-condvar
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A condition variable lets it sleep"
  difficulty: 2
  format: fix
  lines:
  - "Looping is the wait"
  - "A condition variable lets it sleep"
  - The rule still needs a check
  wrong: 0
  fix: "A condition variable lets it sleep"
  decoys:
  - "The waiter signals itself"
  replies:
  - piece: "The waiter signals itself"
    note: "An AI says looping is the wait. Which step fails?"
- key: decision
  concept: os-condvar
  kind: check
  dimension: application
  prompt: "What does a waiter do?"
  reference_answer: "sleeps until signaled"
  difficulty: 2
  format: blanks
  text: "The answer is {{sleeps until signaled}}."
  decoys:
  - "spins"
  replies:
  - piece: "spins"
    note: "An AI says looping is the wait. Which step fails?"
- key: new-case
  concept: os-condvar
  kind: check
  dimension: application
  format: numeric
  prompt: "One signal, one waiter. How many wake?"
  answer: 1
  tolerance: 0
  reference_answer: "The signal wakes one."
  difficulty: 2
- key: another-trace
  concept: os-condvar
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A worker waits for a job. What should the producer do after adding one?"
  reference_answer: "Signal the condition"
  difficulty: 2
  options:
  - text: "Signal the condition"
    correct: true
  - text: "Hope the worker is looping"
    note: "An AI says looping is the wait. Which step fails?"
- key: another-measure
  concept: os-condvar
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A thread waits and nobody signals. Does it run? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No signal, no wake."
  difficulty: 2
- key: another-repair
  concept: os-condvar
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One signal, one waiter. How many wake?"
  answer: 1
  tolerance: 0
  reference_answer: "The signal wakes one."
  difficulty: 2
- key: another-decision
  concept: os-condvar
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One signal, one waiter. How many wake?"
  answer: 1
  tolerance: 0
  reference_answer: "The signal wakes one."
  difficulty: 2
- key: another-new-case
  concept: os-condvar
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One signal, one waiter. How many wake?"
  answer: 1
  tolerance: 0
  reference_answer: "The signal wakes one."
  difficulty: 2
- key: count
  concept: os-condvar
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Nobody signals. Does the waiter run? 0 for no."
  reference_answer: "No signal, no wake."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-condvar
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which lets a thread sleep?"
  reference_answer: "The signal is the wake."
  difficulty: 2
  format: choice
  options:
  - text: "A condition variable"
    correct: true
  - text: "A tight loop"
    note: "The signal is the wake."
- key: elsewhere
  concept: os-condvar
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One signal, one waiter. How many wake?"
  answer: 1
  tolerance: 0
  reference_answer: "The signal wakes one."
  difficulty: 2
- key: first
  concept: os-condvar
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two waiters, one signal. How many wake with a normal signal?"
  reference_answer: "One signal, one wake."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "2"
    note: "One signal, one wake."
- key: sequence
  concept: os-condvar
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Check the condition
  - Wait on the variable
  - Another thread signals
  reference_answer: Check the condition → Wait on the variable → Another thread signals
  difficulty: 2
  stage: apply
---

## Condition variables {#prediction}
<!-- locator: Condition variables -->
<!-- concept: os-condvar -->
<!-- short -->

An AI says a thread should loop until a flag is set. What lets it sleep instead?

### Try it
An AI says a thread should loop until a flag is set. What lets it sleep instead?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-condvar -->
<!-- short -->

A condition variable lets a thread wait until another thread says the condition is true. It sleeps. It does not spin.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-condvar -->
<!-- short -->

**An AI says looping is the wait. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Wait for the signal. Spinning burns the core.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Who has to signal, or the waiter sleeps forever?

## Condition variables {#read}
<!-- locator: Full text -->

**An AI says a thread should loop until a flag is set. What lets it sleep instead?** A condition variable lets a thread wait until another thread says the condition is true. It sleeps. It does not spin.

1. Check the condition
2. Wait on the variable
3. Another thread signals

**A thread waits and nobody signals. Does it run? Answer 0 for no.** No signal, no wake.

Wait for the signal. Spinning burns the core.

**What does a waiter do?** sleeps until signaled

### Compare the outcomes
Looping works and wastes the core. The condition variable is the sleep.

**Watch for this mistake.** An AI says looping is the wait. Which step fails?

**Think back.** Who has to signal, or the waiter sleeps forever?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
