---
slug: os-19-async-io
title: Async I/O
objectives:
- When does the thread get the result?
- What does it do meanwhile?
concepts:
- os-async
exercises:
- key: trace
  concept: os-async
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start the I/O
  - Do other work
  - Collect the result
  reference_answer: Start the I/O → Do other work → Collect the result
  difficulty: 2
- key: measure
  concept: os-async
  kind: check
  dimension: application
  format: numeric
  prompt: "One async read. Does the thread wait for it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It returns and does other work."
  difficulty: 2
- key: repair
  concept: os-async
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Async frees the thread"
  difficulty: 2
  format: fix
  lines:
  - "Async is faster I/O"
  - "Async frees the thread"
  - The rule still needs a check
  wrong: 0
  fix: "Async frees the thread"
  decoys:
  - "Async skips the I/O"
  replies:
  - piece: "Async skips the I/O"
    note: "An AI says async is faster I/O. Which step fails?"
- key: decision
  concept: os-async
  kind: check
  dimension: application
  prompt: "What does an async call do?"
  reference_answer: "starts the I/O and returns"
  difficulty: 2
  format: blanks
  text: "The answer is {{starts the I/O and returns}}."
  decoys:
  - "waits"
  replies:
  - piece: "waits"
    note: "An AI says async is faster I/O. Which step fails?"
- key: new-case
  concept: os-async
  kind: check
  dimension: application
  format: numeric
  prompt: "Two async reads started. How many is the thread waiting on?"
  answer: 0
  tolerance: 0
  reference_answer: "It is free."
  difficulty: 2
- key: another-trace
  concept: os-async
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A server starts a read and serves another user. Which call is that?"
  reference_answer: "Async"
  difficulty: 2
  options:
  - text: "Async"
    correct: true
  - text: "Blocking"
    note: "An AI says async is faster I/O. Which step fails?"
- key: another-measure
  concept: os-async
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One async read. Does the thread wait for it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It returns and does other work."
  difficulty: 2
- key: another-repair
  concept: os-async
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two async reads started. How many is the thread waiting on?"
  answer: 0
  tolerance: 0
  reference_answer: "It is free."
  difficulty: 2
- key: another-decision
  concept: os-async
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two async reads started. How many is the thread waiting on?"
  answer: 0
  tolerance: 0
  reference_answer: "It is free."
  difficulty: 2
- key: another-new-case
  concept: os-async
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two async reads started. How many is the thread waiting on?"
  answer: 0
  tolerance: 0
  reference_answer: "It is free."
  difficulty: 2
- key: count
  concept: os-async
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does the thread wait? 0 for no."
  reference_answer: "It returns and does other work."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-async
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which frees the thread?"
  reference_answer: "Async returns."
  difficulty: 2
  format: choice
  options:
  - text: "Async"
    correct: true
  - text: "Blocking"
    note: "Async returns."
- key: elsewhere
  concept: os-async
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two async reads started. How many is the thread waiting on?"
  answer: 0
  tolerance: 0
  reference_answer: "It is free."
  difficulty: 2
- key: first
  concept: os-async
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Three reads started async. What can the thread do?"
  reference_answer: "It is free until they finish."
  difficulty: 2
  format: choice
  options:
  - text: "Other work"
    correct: true
  - text: "Nothing"
    note: "It is free until they finish."
- key: sequence
  concept: os-async
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start the I/O
  - Do other work
  - Collect the result
  reference_answer: Start the I/O → Do other work → Collect the result
  difficulty: 2
  stage: apply
---

## Async I/O {#prediction}
<!-- locator: Async I/O -->
<!-- concept: os-async -->
<!-- short -->

An AI says async means the I/O is faster. What does it actually change?

### Try it
An AI says async means the I/O is faster. What does it actually change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-async -->
<!-- short -->

An async call starts the I/O and returns. The thread does other work until it finishes. The I/O is not faster. The thread is free.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-async -->
<!-- short -->

**An AI says async is faster I/O. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Free thread, same I/O. Faster was the wrong claim.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What does the thread do between the start and the finish?

## Async I/O {#read}
<!-- locator: Full text -->

**An AI says async means the I/O is faster. What does it actually change?** An async call starts the I/O and returns. The thread does other work until it finishes. The I/O is not faster. The thread is free.

1. Start the I/O
2. Do other work
3. Collect the result

**One async read. Does the thread wait for it? Answer 0 for no.** It returns and does other work.

Free thread, same I/O. Faster was the wrong claim.

**What does an async call do?** starts the I/O and returns

### Compare the outcomes
Faster I/O was not the change. The thread is free. The disk is the same.

**Watch for this mistake.** An AI says async is faster I/O. Which step fails?

**Think back.** What does the thread do between the start and the finish?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
