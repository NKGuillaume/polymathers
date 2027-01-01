---
slug: os-15-page-faults
title: Page faults
objectives:
- What is a fault?
- Who brings the page in?
concepts:
- os-page-faults
exercises:
- key: trace
  concept: os-page-faults
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Miss in the table
  - Kernel brings the page
  - The program continues
  reference_answer: Miss in the table → Kernel brings the page → The program continues
  difficulty: 2
- key: measure
  concept: os-page-faults
  kind: check
  dimension: application
  format: numeric
  prompt: "One miss. Is the program done? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It waits and continues."
  difficulty: 2
- key: repair
  concept: os-page-faults
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A fault is a miss the kernel fills"
  difficulty: 2
  format: fix
  lines:
  - "A fault is a crash"
  - "A fault is a miss the kernel fills"
  - The rule still needs a check
  wrong: 0
  fix: "A fault is a miss the kernel fills"
  decoys:
  - "The program brings the page"
  replies:
  - piece: "The program brings the page"
    note: "An AI calls every fault a crash. Which step fails?"
- key: decision
  concept: os-page-faults
  kind: check
  dimension: application
  prompt: "What is a page fault?"
  reference_answer: "a miss in the page table"
  difficulty: 2
  format: blanks
  text: "The answer is {{a miss in the page table}}."
  decoys:
  - "a crash"
  replies:
  - piece: "a crash"
    note: "An AI calls every fault a crash. Which step fails?"
- key: new-case
  concept: os-page-faults
  kind: check
  dimension: application
  format: numeric
  prompt: "Two misses. How many pages does the kernel bring?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: os-page-faults
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A video editor touches a frame that is not in memory. What happens?"
  reference_answer: "A fault, and the kernel brings it"
  difficulty: 2
  options:
  - text: "A fault, and the kernel brings it"
    correct: true
  - text: "The editor crashes"
    note: "An AI calls every fault a crash. Which step fails?"
- key: another-measure
  concept: os-page-faults
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. One miss. Is the program done? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "It waits and continues."
  difficulty: 2
- key: another-repair
  concept: os-page-faults
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two misses. How many pages does the kernel bring?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: os-page-faults
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two misses. How many pages does the kernel bring?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: os-page-faults
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two misses. How many pages does the kernel bring?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: os-page-faults
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is the program done on one miss? 0 for no."
  reference_answer: "It waits and continues."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: os-page-faults
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Who brings the page in?"
  reference_answer: "The program waits."
  difficulty: 2
  format: choice
  options:
  - text: "The kernel"
    correct: true
  - text: "The program"
    note: "The program waits."
- key: elsewhere
  concept: os-page-faults
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two misses. How many pages does the kernel bring?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: os-page-faults
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Three frames miss. How many faults?"
  reference_answer: "One miss, one fault."
  difficulty: 2
  format: choice
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "One miss, one fault."
- key: sequence
  concept: os-page-faults
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Miss in the table
  - Kernel brings the page
  - The program continues
  reference_answer: Miss in the table → Kernel brings the page → The program continues
  difficulty: 2
  stage: apply
---

## Page faults {#prediction}
<!-- locator: Page faults -->
<!-- concept: os-page-faults -->
<!-- short -->

An AI says a page fault is a crash. What is it?

### Try it
An AI says a page fault is a crash. What is it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: os-page-faults -->
<!-- short -->

A page fault is a miss in the page table. The kernel brings the page in. The program waits, then continues.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: os-page-faults -->
<!-- short -->

**An AI calls every fault a crash. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A miss, not a crash. The kernel fills it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make a fault into a real crash?

## Page faults {#read}
<!-- locator: Full text -->

**An AI says a page fault is a crash. What is it?** A page fault is a miss in the page table. The kernel brings the page in. The program waits, then continues.

1. Miss in the table
2. Kernel brings the page
3. The program continues

**One miss. Is the program done? Answer 0 for no.** It waits and continues.

A miss, not a crash. The kernel fills it.

**What is a page fault?** a miss in the page table

### Compare the outcomes
Crash was the wrong word. A fault is a miss the kernel fills.

**Watch for this mistake.** An AI calls every fault a crash. Which step fails?

**Think back.** What would make a fault into a real crash?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
