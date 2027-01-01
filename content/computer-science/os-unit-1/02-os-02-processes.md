---
slug: os-02-processes
title: Processes
objectives:
- What does a process own?
- What does it not share?
concepts:
- os-processes
exercises:
- key: trace
  concept: os-processes
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start the program
  - Give it its own memory
  - Give it its own files
  reference_answer: Start the program → Give it its own memory → Give it its own files
  difficulty: 2
- key: measure
  concept: os-processes
  kind: check
  dimension: application
  format: numeric
  prompt: "Two processes. How many memories?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: os-processes
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Each process has its own memory"
  difficulty: 2
  format: fix
  lines:
  - "Processes share memory"
  - "Each process has its own memory"
  - The rule still needs a check
  wrong: 0
  fix: "Each process has its own memory"
  decoys:
  - "A process is a file"
  replies:
  - piece: "A process is a file"
    note: "An AI says processes share memory. Which step fails?"
- key: decision
  concept: os-processes
  kind: check
  dimension: application
  prompt: "What does a process own?"
  reference_answer: "its memory and its files"
  difficulty: 2
  format: blanks
  text: "The answer is {{its memory and its files}}."
  decoys:
  - "every process's memory"
  replies:
  - piece: "every process's memory"
    note: "An AI says processes share memory. Which step fails?"
- key: new-case
  concept: os-processes
  kind: check
  dimension: application
  format: numeric
  prompt: "Three processes. How many open-file lists?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: os-processes
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A chat server and a browser run at once. Can the browser read the server's memory?"
  reference_answer: "No"
  difficulty: 2
  options:
  - text: "No"
    correct: true
  - text: "Yes"
    note: "An AI says processes share memory. Which step fails?"
- key: another-measure
  concept: os-processes
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two processes. How many memories?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: os-processes
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Three processes. How many open-file lists?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: os-processes
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Three processes. How many open-file lists?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: os-processes
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Three processes. How many open-file lists?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: os-processes
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two processes. Memories?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: os-processes
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which does a process own?"
  reference_answer: "Own memory is the point."
  difficulty: 2
  format: choice
  options:
  - text: "Its own memory"
    correct: true
  - text: "Every process's memory"
    note: "Own memory is the point."
- key: elsewhere
  concept: os-processes
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Three processes. How many open-file lists?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: os-processes
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A crash in one process. Does the other process's memory survive?"
  reference_answer: "They do not share it."
  difficulty: 2
  format: choice
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "They do not share it."
- key: sequence
  concept: os-processes
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start the program
  - Give it its own memory
  - Give it its own files
  reference_answer: Start the program → Give it its own memory → Give it its own files
  difficulty: 2
  stage: apply
---

## Processes {#prediction}
<!-- locator: Processes -->
<!-- concept: os-processes -->
<!-- short -->

An AI says two processes share their memory. What does each one own?

### Try it
An AI says two processes share their memory. What does each one own?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-processes -->
<!-- short -->

A process is a running program with its own memory and its own open files. Another process cannot read them.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-processes -->
<!-- short -->

**An AI says processes share memory. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Own memory, own files. Sharing those is a different idea.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would one process have to do to see the other's memory?

## Processes {#read}
<!-- locator: Full text -->

**An AI says two processes share their memory. What does each one own?** A process is a running program with its own memory and its own open files. Another process cannot read them.

1. Start the program
2. Give it its own memory
3. Give it its own files

**Two processes. How many memories?** One each.

Own memory, own files. Sharing those is a different idea.

**What does a process own?** its memory and its files

### Compare the outcomes
Two processes, one memory, would be a bug. Each owns its own.

**Watch for this mistake.** An AI says processes share memory. Which step fails?

**Think back.** What would one process have to do to see the other's memory?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
