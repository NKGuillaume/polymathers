---
slug: os-03-system-calls
title: System calls
objectives:
- What does a program ask the kernel for?
- What can it not do itself?
concepts:
- os-syscalls
exercises:
- key: trace
  concept: os-syscalls
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the thing the program cannot do
  - Make the call
  - Use the result
  reference_answer: Name the thing the program cannot do → Make the call → Use the result
  difficulty: 2
- key: measure
  concept: os-syscalls
  kind: check
  dimension: application
  format: numeric
  prompt: "Opening a file. Is that a system call? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The program cannot open a file itself."
  difficulty: 2
- key: repair
  concept: os-syscalls
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The program asks the kernel"
  difficulty: 2
  format: fix
  lines:
  - "The program writes the disk"
  - "The program asks the kernel"
  - The rule still needs a check
  wrong: 0
  fix: "The program asks the kernel"
  decoys:
  - "Arithmetic is a system call"
  replies:
  - piece: "Arithmetic is a system call"
    note: "An AI says the program writes the disk. Which step fails?"
- key: decision
  concept: os-syscalls
  kind: check
  dimension: application
  prompt: "What is a system call?"
  reference_answer: "a request to the kernel"
  difficulty: 2
  format: blanks
  text: "The answer is {{a request to the kernel}}."
  decoys:
  - "a loop in the program"
  replies:
  - piece: "a loop in the program"
    note: "An AI says the program writes the disk. Which step fails?"
- key: new-case
  concept: os-syscalls
  kind: check
  dimension: application
  format: numeric
  prompt: "Adding two numbers. Is that a system call? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The program can add."
  difficulty: 2
- key: another-trace
  concept: os-syscalls
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A server wants a new connection. Who opens the socket?"
  reference_answer: "The kernel, after a call"
  difficulty: 2
  options:
  - text: "The kernel, after a call"
    correct: true
  - text: "The program, on the wire"
    note: "An AI says the program writes the disk. Which step fails?"
- key: another-measure
  concept: os-syscalls
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Opening a file. Is that a system call? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "The program cannot open a file itself."
  difficulty: 2
- key: another-repair
  concept: os-syscalls
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Adding two numbers. Is that a system call? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The program can add."
  difficulty: 2
- key: another-decision
  concept: os-syscalls
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Adding two numbers. Is that a system call? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The program can add."
  difficulty: 2
- key: another-new-case
  concept: os-syscalls
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Adding two numbers. Is that a system call? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The program can add."
  difficulty: 2
- key: count
  concept: os-syscalls
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Opening a file is a call? 1 for yes."
  reference_answer: "The program cannot open a file itself."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: os-syscalls
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is a system call?"
  reference_answer: "Adding needs no kernel."
  difficulty: 2
  format: choice
  options:
  - text: "Opening a file"
    correct: true
  - text: "Adding two numbers"
    note: "Adding needs no kernel."
- key: elsewhere
  concept: os-syscalls
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Adding two numbers. Is that a system call? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The program can add."
  difficulty: 2
- key: first
  concept: os-syscalls
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A program reads a keystroke. Who talks to the keyboard?"
  reference_answer: "The program asks. The kernel reads."
  difficulty: 2
  format: choice
  options:
  - text: "The kernel"
    correct: true
  - text: "The program"
    note: "The program asks. The kernel reads."
- key: sequence
  concept: os-syscalls
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the thing the program cannot do
  - Make the call
  - Use the result
  reference_answer: Name the thing the program cannot do → Make the call → Use the result
  difficulty: 2
  stage: apply
---

## System calls {#prediction}
<!-- locator: System calls -->
<!-- concept: os-syscalls -->
<!-- short -->

An AI says a program opens a file by writing the disk itself. What does it actually do?

### Try it
An AI says a program opens a file by writing the disk itself. What does it actually do?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-syscalls -->
<!-- short -->

A system call is how a program asks the kernel to do something it cannot do itself. Opening a file is a call.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-syscalls -->
<!-- short -->

**An AI says the program writes the disk. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Ask the kernel. The program does not touch the disk.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which action is a system call, and which is just arithmetic?

## System calls {#read}
<!-- locator: Full text -->

**An AI says a program opens a file by writing the disk itself. What does it actually do?** A system call is how a program asks the kernel to do something it cannot do itself. Opening a file is a call.

1. Name the thing the program cannot do
2. Make the call
3. Use the result

**Opening a file. Is that a system call? Answer 1 for yes.** The program cannot open a file itself.

Ask the kernel. The program does not touch the disk.

**What is a system call?** a request to the kernel

### Compare the outcomes
Writing the disk yourself is what the kernel is for. The program makes a call.

**Watch for this mistake.** An AI says the program writes the disk. Which step fails?

**Think back.** Which action is a system call, and which is just arithmetic?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
