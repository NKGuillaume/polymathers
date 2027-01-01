---
slug: hcw-09-memory-cells
title: Memory cells and the clock
objectives:
- When does a cell store a new bit?
- What does it hold between clocks?
concepts:
- hcw-memory-cells
exercises:
- key: trace
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read the input
  - Wait for the clock
  - Store
  reference_answer: Read the input → Wait for the clock → Store
  difficulty: 2
- key: measure
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: numeric
  prompt: "Input changes, clock does not. Does the stored bit change? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No clock, no store."
  difficulty: 2
- key: repair
  concept: hcw-memory-cells
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The cell waits for the clock"
  difficulty: 2
  format: fix
  lines:
  - "The cell follows the input"
  - "The cell waits for the clock"
  - The rule still needs a check
  wrong: 0
  fix: "The cell waits for the clock"
  decoys:
  - "The clock clears the cell"
  replies:
  - piece: "The clock clears the cell"
    note: "An AI says the cell follows the input. Which step fails?"
- key: decision
  concept: hcw-memory-cells
  kind: check
  dimension: application
  prompt: "When does a cell store?"
  reference_answer: "on the clock"
  difficulty: 2
  format: blanks
  text: "The answer is {{on the clock}}."
  decoys:
  - "when the input changes"
  replies:
  - piece: "when the input changes"
    note: "An AI says the cell follows the input. Which step fails?"
- key: new-case
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: numeric
  prompt: "Clock ticks, input is 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "The clock stores the input."
  difficulty: 2
- key: another-trace
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A register should keep its value while the input wiggles. Which signal must stay quiet?"
  reference_answer: "The clock"
  difficulty: 2
  options:
  - text: "The clock"
    correct: true
  - text: "The input"
    note: "An AI says the cell follows the input. Which step fails?"
- key: another-measure
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Input changes, clock does not. Does the stored bit change? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No clock, no store."
  difficulty: 2
- key: another-repair
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Clock ticks, input is 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "The clock stores the input."
  difficulty: 2
- key: another-decision
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Clock ticks, input is 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "The clock stores the input."
  difficulty: 2
- key: another-new-case
  concept: hcw-memory-cells
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Clock ticks, input is 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "The clock stores the input."
  difficulty: 2
- key: count
  concept: hcw-memory-cells
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Input changes, no clock. Does the bit change? 0 for no."
  reference_answer: "No clock, no store."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-memory-cells
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which signal writes the cell?"
  reference_answer: "The clock is the store."
  difficulty: 2
  format: choice
  options:
  - text: "The clock"
    correct: true
  - text: "The input alone"
    note: "The clock is the store."
- key: elsewhere
  concept: hcw-memory-cells
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Clock ticks, input is 1. What is stored?"
  answer: 1
  tolerance: 0
  reference_answer: "The clock stores the input."
  difficulty: 2
- key: first
  concept: hcw-memory-cells
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Input flips twice and the clock never ticks. What is stored?"
  reference_answer: "No clock, no store."
  difficulty: 2
  format: choice
  options:
  - text: "The old bit"
    correct: true
  - text: "The newest input"
    note: "No clock, no store."
- key: sequence
  concept: hcw-memory-cells
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the input
  - Wait for the clock
  - Store
  reference_answer: Read the input → Wait for the clock → Store
  difficulty: 2
  stage: apply
---

## Memory cells and the clock {#prediction}
<!-- locator: Memory cells and the clock -->
<!-- concept: hcw-memory-cells -->
<!-- short -->

An AI says a memory cell changes the moment its input changes. When does it actually store?

### Try it
An AI says a memory cell changes the moment its input changes. When does it actually store?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-memory-cells -->
<!-- short -->

A memory cell holds its bit until the clock says to store. Between clocks the input can change and the cell does not.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-memory-cells -->
<!-- short -->

**An AI says the cell follows the input. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The clock is the store signal. The input alone does not write.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What happens to the stored bit if the input changes and the clock does not?

## Memory cells and the clock {#read}
<!-- locator: Full text -->

**An AI says a memory cell changes the moment its input changes. When does it actually store?** A memory cell holds its bit until the clock says to store. Between clocks the input can change and the cell does not.

1. Read the input
2. Wait for the clock
3. Store

**Input changes, clock does not. Does the stored bit change? Answer 0 for no.** No clock, no store.

The clock is the store signal. The input alone does not write.

**When does a cell store?** on the clock

### Compare the outcomes
The input changed. The cell did not. The clock never said to store.

**Watch for this mistake.** An AI says the cell follows the input. Which step fails?

**Think back.** What happens to the stored bit if the input changes and the clock does not?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
