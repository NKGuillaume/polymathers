---
slug: os-18-blocking-io
title: Blocking I/O
objectives:
- What does the thread do while it waits?
- What else could it have done?
concepts:
- os-blocking
exercises:
- key: trace
  concept: os-blocking
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start the read
  - Wait until it finishes
  - Then continue
  reference_answer: Start the read → Wait until it finishes → Then continue
  difficulty: 2
- key: measure
  concept: os-blocking
  kind: check
  dimension: application
  format: numeric
  prompt: "One blocking read. How many other things does that thread do while it waits?"
  answer: 0
  tolerance: 0
  reference_answer: "Nothing."
  difficulty: 2
- key: repair
  concept: os-blocking
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The thread waits"
  difficulty: 2
  format: fix
  lines:
  - "The thread keeps working"
  - "The thread waits"
  - The rule still needs a check
  wrong: 0
  fix: "The thread waits"
  decoys:
  - "Blocking means fast"
  replies:
  - piece: "Blocking means fast"
    note: "An AI says the thread keeps working. Which step fails?"
- key: decision
  concept: os-blocking
  kind: check
  dimension: application
  prompt: "What does a blocking call do?"
  reference_answer: "waits until the I/O finishes"
  difficulty: 2
  format: blanks
  text: "The answer is {{waits until the I/O finishes}}."
  decoys:
  - "returns at once"
  replies:
  - piece: "returns at once"
    note: "An AI says the thread keeps working. Which step fails?"
- key: new-case
  concept: os-blocking
  kind: check
  dimension: application
  format: numeric
  prompt: "Two blocking reads in a row. How many waits?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: os-blocking
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A server thread reads a socket and blocks. What can it do for other users?"
  reference_answer: "Nothing, until the read finishes"
  difficulty: 2
  options:
  - text: "Nothing, until the read finishes"
    correct: true
  - text: "Serve them"
    note: "An AI says the thread keeps working. Which step fails?"
- key: another-measure
  concept: os-blocking
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One blocking read. How many other things does that thread do while it waits?"
  answer: 0
  tolerance: 0
  reference_answer: "Nothing."
  difficulty: 2
- key: another-repair
  concept: os-blocking
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two blocking reads in a row. How many waits?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: os-blocking
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two blocking reads in a row. How many waits?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: os-blocking
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two blocking reads in a row. How many waits?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: os-blocking
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Other things during one blocking read?"
  reference_answer: "Nothing."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-blocking
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which waits?"
  reference_answer: "Blocking is the wait."
  difficulty: 2
  format: choice
  options:
  - text: "A blocking read"
    correct: true
  - text: "A call that returns at once"
    note: "Blocking is the wait."
- key: elsewhere
  concept: os-blocking
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two blocking reads in a row. How many waits?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: os-blocking
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A thread blocks on a slow disk. How many requests can it handle meanwhile?"
  reference_answer: "It is waiting."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "Many"
    note: "It is waiting."
- key: sequence
  concept: os-blocking
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start the read
  - Wait until it finishes
  - Then continue
  reference_answer: Start the read → Wait until it finishes → Then continue
  difficulty: 2
  stage: apply
---

## Blocking I/O {#prediction}
<!-- locator: Blocking I/O -->
<!-- concept: os-blocking -->
<!-- short -->

An AI says a blocking read is fine because the data arrives. What does the thread do until then?

### Try it
An AI says a blocking read is fine because the data arrives. What does the thread do until then?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-blocking -->
<!-- short -->

A blocking call waits until the I/O finishes. The thread does nothing else.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-blocking -->
<!-- short -->

**An AI says the thread keeps working. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
It waits. Nothing else runs on that thread.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would a non-blocking call let the thread do?

## Blocking I/O {#read}
<!-- locator: Full text -->

**An AI says a blocking read is fine because the data arrives. What does the thread do until then?** A blocking call waits until the I/O finishes. The thread does nothing else.

1. Start the read
2. Wait until it finishes
3. Then continue

**One blocking read. How many other things does that thread do while it waits?** Nothing.

It waits. Nothing else runs on that thread.

**What does a blocking call do?** waits until the I/O finishes

### Compare the outcomes
The data does arrive. Until it does, the thread does nothing. That is the cost.

**Watch for this mistake.** An AI says the thread keeps working. Which step fails?

**Think back.** What would a non-blocking call let the thread do?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
