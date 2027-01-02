---
slug: os-07-threads
title: Threads
objectives:
- What do threads share?
- What does each one own?
concepts:
- os-threads
exercises:
- key: trace
  concept: os-threads
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start the process
  - Start threads in it
  - They share its memory
  reference_answer: Start the process → Start threads in it → They share its memory
  difficulty: 2
- key: measure
  concept: os-threads
  kind: check
  dimension: application
  format: numeric
  prompt: "Two threads. How many memories do they share?"
  answer: 1
  tolerance: 0
  reference_answer: "One process, one memory."
  difficulty: 2
- key: repair
  concept: os-threads
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Threads share the process memory"
  difficulty: 2
  format: fix
  lines:
  - "Threads have separate memory"
  - "Threads share the process memory"
  - The rule still needs a check
  wrong: 0
  fix: "Threads share the process memory"
  decoys:
  - "A thread is a process"
  replies:
  - piece: "A thread is a process"
    note: "An AI says threads have separate memory. Which step fails?"
- key: decision
  concept: os-threads
  kind: check
  dimension: application
  prompt: "What do threads share?"
  reference_answer: "the process memory"
  difficulty: 2
  format: blanks
  text: "The answer is {{the process memory}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says threads have separate memory. Which step fails?"
- key: new-case
  concept: os-threads
  kind: check
  dimension: application
  format: numeric
  prompt: "Two threads. How many stacks?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: os-threads
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Two handlers in one server. Can one read the other's variable?"
  reference_answer: "Yes, they share memory"
  difficulty: 2
  options:
  - text: "Yes, they share memory"
    correct: true
  - text: "No, they are processes"
    note: "An AI says threads have separate memory. Which step fails?"
- key: another-measure
  concept: os-threads
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two threads. How many memories do they share?"
  answer: 1
  tolerance: 0
  reference_answer: "One process, one memory."
  difficulty: 2
- key: another-repair
  concept: os-threads
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two threads. How many stacks?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: os-threads
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two threads. How many stacks?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: os-threads
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two threads. How many stacks?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: os-threads
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Memories shared by two threads?"
  reference_answer: "One process, one memory."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-threads
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which do threads share?"
  reference_answer: "Shared memory is the point."
  difficulty: 2
  format: choice
  options:
  - text: "The process memory"
    correct: true
  - text: "Nothing"
    note: "Shared memory is the point."
- key: elsewhere
  concept: os-threads
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two threads. How many stacks?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: os-threads
  kind: end_check
  stage: apply
  dimension: application
  prompt: "One server, two threads. How many processes?"
  reference_answer: "Threads live in one process."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "2"
    note: "Threads live in one process."
- key: sequence
  concept: os-threads
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start the process
  - Start threads in it
  - They share its memory
  reference_answer: Start the process → Start threads in it → They share its memory
  difficulty: 2
  stage: apply
---

## Threads {#prediction}
<!-- locator: Threads -->
<!-- concept: os-threads -->
<!-- short -->

An AI says threads are processes. What do they share that processes do not?

### Try it
An AI says threads are processes. What do they share that processes do not?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-threads -->
<!-- short -->

Threads share one process's memory and run at the same time. Each has its own stack.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-threads -->
<!-- short -->

**An AI says threads have separate memory. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Shared memory, own stack. That is the difference from processes.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What can one thread see that another process cannot?

## Threads {#read}
<!-- locator: Full text -->

**An AI says threads are processes. What do they share that processes do not?** Threads share one process's memory and run at the same time. Each has its own stack.

1. Start the process
2. Start threads in it
3. They share its memory

**Two threads. How many memories do they share?** One process, one memory.

Shared memory, own stack. That is the difference from processes.

**What do threads share?** the process memory

### Compare the outcomes
Calling them processes misses the share. Threads share the memory.

**Watch for this mistake.** An AI says threads have separate memory. Which step fails?

**Think back.** What can one thread see that another process cannot?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
