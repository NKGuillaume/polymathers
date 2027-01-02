---
slug: os-01-what-an-os-does
title: What an operating system does
objectives:
- What does each program get to ignore?
- What does the kernel still do?
concepts:
- os-role
exercises:
- key: trace
  concept: os-role
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name what the program ignores
  - Name what the kernel does instead
  - Ask what breaks if the kernel stops
  reference_answer: Name what the program ignores → Name what the kernel does instead → Ask what breaks if the kernel stops
  difficulty: 2
- key: measure
  concept: os-role
  kind: check
  dimension: application
  format: numeric
  prompt: "How many things does a program get to ignore in this list of 3?"
  answer: 3
  tolerance: 0
  reference_answer: "Other programs, the real disk, the real memory."
  difficulty: 2
- key: repair
  concept: os-role
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The program ignores what the kernel does"
  difficulty: 2
  format: fix
  lines:
  - "The program does everything itself"
  - "The program ignores what the kernel does"
  - The rule still needs a check
  wrong: 0
  fix: "The program ignores what the kernel does"
  decoys:
  - "The kernel is the program"
  replies:
  - piece: "The kernel is the program"
    note: "An AI says the program does everything itself. Which step fails?"
- key: decision
  concept: os-role
  kind: check
  dimension: application
  prompt: "What does the program get to ignore?"
  reference_answer: "other programs and the real disk"
  difficulty: 2
  format: blanks
  text: "The answer is {{other programs and the real disk}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI says the program does everything itself. Which step fails?"
- key: new-case
  concept: os-role
  kind: check
  dimension: application
  format: numeric
  prompt: "How many programs can share one disk through the kernel?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel is what lets them share."
  difficulty: 2
- key: another-trace
  concept: os-role
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A chat app never names the other apps. Who is keeping them apart?"
  reference_answer: "The kernel"
  difficulty: 2
  options:
  - text: "The kernel"
    correct: true
  - text: "The chat app"
    note: "An AI says the program does everything itself. Which step fails?"
- key: another-measure
  concept: os-role
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many things does a program get to ignore in this list of 3?"
  answer: 3
  tolerance: 0
  reference_answer: "Other programs, the real disk, the real memory."
  difficulty: 2
- key: another-repair
  concept: os-role
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many programs can share one disk through the kernel?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel is what lets them share."
  difficulty: 2
- key: another-decision
  concept: os-role
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many programs can share one disk through the kernel?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel is what lets them share."
  difficulty: 2
- key: another-new-case
  concept: os-role
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many programs can share one disk through the kernel?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel is what lets them share."
  difficulty: 2
- key: count
  concept: os-role
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Things a program ignores, of 3?"
  reference_answer: "Other programs, the real disk, the real memory."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: os-role
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which does the program get to ignore?"
  reference_answer: "The kernel keeps the others apart."
  difficulty: 2
  format: choice
  options:
  - text: "Other programs"
    correct: true
  - text: "Its own logic"
    note: "The kernel keeps the others apart."
- key: elsewhere
  concept: os-role
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many programs can share one disk through the kernel?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel is what lets them share."
  difficulty: 2
- key: first
  concept: os-role
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Two apps write files. Who stops them writing the same block?"
  reference_answer: "They ignore each other. The kernel does not."
  difficulty: 2
  format: choice
  options:
  - text: "The kernel"
    correct: true
  - text: "Each app"
    note: "They ignore each other. The kernel does not."
- key: sequence
  concept: os-role
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name what the program ignores
  - Name what the kernel does instead
  - Ask what breaks if the kernel stops
  reference_answer: Name what the program ignores → Name what the kernel does instead → Ask what breaks if the kernel stops
  difficulty: 2
  stage: apply
---

## What an operating system does {#prediction}
<!-- locator: What an operating system does -->
<!-- concept: os-role -->
<!-- short -->

An AI says the operating system runs your program. What does the program get to ignore?

### Try it
An AI says the operating system runs your program. What does the program get to ignore?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-role -->
<!-- short -->

An operating system is the set of things a program is allowed to ignore: other programs, the real disk, the real memory. The kernel still does those.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-role -->
<!-- short -->

**An AI says the program does everything itself. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The program ignores them. The kernel does not.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which of those would a program notice if the kernel stopped?

## What an operating system does {#read}
<!-- locator: Full text -->

**An AI says the operating system runs your program. What does the program get to ignore?** An operating system is the set of things a program is allowed to ignore: other programs, the real disk, the real memory. The kernel still does those.

1. Name what the program ignores
2. Name what the kernel does instead
3. Ask what breaks if the kernel stops

**How many things does a program get to ignore in this list of 3?** Other programs, the real disk, the real memory.

The program ignores them. The kernel does not.

**What does the program get to ignore?** other programs and the real disk

### Compare the outcomes
The app never mentions the other apps. That silence is the operating system.

**Watch for this mistake.** An AI says the program does everything itself. Which step fails?

**Think back.** Which of those would a program notice if the kernel stopped?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
