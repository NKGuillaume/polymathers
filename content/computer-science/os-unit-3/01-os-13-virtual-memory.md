---
slug: os-13-virtual-memory
title: Virtual memory
objectives:
- What does each process see?
- What is really there?
concepts:
- os-virtual-memory
exercises:
- key: trace
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Give the process addresses
  - Map them to real memory
  - Notice when real memory runs out
  reference_answer: Give the process addresses → Map them to real memory → Notice when real memory runs out
  difficulty: 2
- key: measure
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: numeric
  prompt: "Two processes. How many address spaces?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: os-virtual-memory
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The addresses are its own, the memory is mapped"
  difficulty: 2
  format: fix
  lines:
  - "The memory is really its own"
  - "The addresses are its own, the memory is mapped"
  - The rule still needs a check
  wrong: 0
  fix: "The addresses are its own, the memory is mapped"
  decoys:
  - "Virtual memory is disk"
  replies:
  - piece: "Virtual memory is disk"
    note: "An AI says the memory is really its own. Which step fails?"
- key: decision
  concept: os-virtual-memory
  kind: check
  dimension: application
  prompt: "What does a process see?"
  reference_answer: "its own address space"
  difficulty: 2
  format: blanks
  text: "The answer is {{its own address space}}."
  decoys:
  - "the real layout"
  replies:
  - piece: "the real layout"
    note: "An AI says the memory is really its own. Which step fails?"
- key: new-case
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: numeric
  prompt: "Two processes can both have address 0. How many real locations is that?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel maps them apart."
  difficulty: 2
- key: another-trace
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A video editor and a browser both use address 1000. Do they share that real memory?"
  reference_answer: "No, the kernel maps them apart"
  difficulty: 2
  options:
  - text: "No, the kernel maps them apart"
    correct: true
  - text: "Yes"
    note: "An AI says the memory is really its own. Which step fails?"
- key: another-measure
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two processes. How many address spaces?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two processes can both have address 0. How many real locations is that?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel maps them apart."
  difficulty: 2
- key: another-decision
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two processes can both have address 0. How many real locations is that?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel maps them apart."
  difficulty: 2
- key: another-new-case
  concept: os-virtual-memory
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two processes can both have address 0. How many real locations is that?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel maps them apart."
  difficulty: 2
- key: count
  concept: os-virtual-memory
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Address spaces for two processes?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: os-virtual-memory
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is the fiction?"
  reference_answer: "The map is real. The ownership is not."
  difficulty: 2
  format: choice
  options:
  - text: "You have the memory to yourself"
    correct: true
  - text: "The kernel maps addresses"
    note: "The map is real. The ownership is not."
- key: elsewhere
  concept: os-virtual-memory
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two processes can both have address 0. How many real locations is that?"
  answer: 2
  tolerance: 0
  reference_answer: "The kernel maps them apart."
  difficulty: 2
- key: first
  concept: os-virtual-memory
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Real memory runs out. What fails?"
  reference_answer: "The map has nowhere to go."
  difficulty: 2
  format: choice
  options:
  - text: "The fiction that you have it to yourself"
    correct: true
  - text: "The addresses"
    note: "The map has nowhere to go."
- key: sequence
  concept: os-virtual-memory
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Give the process addresses
  - Map them to real memory
  - Notice when real memory runs out
  reference_answer: Give the process addresses → Map them to real memory → Notice when real memory runs out
  difficulty: 2
  stage: apply
---

## Virtual memory {#prediction}
<!-- locator: Virtual memory -->
<!-- concept: os-virtual-memory -->
<!-- short -->

An AI says a process has the memory to itself. When does that fail?

### Try it
An AI says a process has the memory to itself. When does that fail?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-virtual-memory -->
<!-- short -->

Each process sees its own address space. The kernel maps it to real memory. The fiction fails when real memory runs out.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-virtual-memory -->
<!-- short -->

**An AI says the memory is really its own. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Own addresses, shared real memory. The map is the kernel's.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would a process see if the kernel stopped mapping?

## Virtual memory {#read}
<!-- locator: Full text -->

**An AI says a process has the memory to itself. When does that fail?** Each process sees its own address space. The kernel maps it to real memory. The fiction fails when real memory runs out.

1. Give the process addresses
2. Map them to real memory
3. Notice when real memory runs out

**Two processes. How many address spaces?** One each.

Own addresses, shared real memory. The map is the kernel's.

**What does a process see?** its own address space

### Compare the outcomes
Own memory is useful and false. The kernel is mapping you onto shared real memory.

**Watch for this mistake.** An AI says the memory is really its own. Which step fails?

**Think back.** What would a process see if the kernel stopped mapping?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
