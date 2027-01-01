---
slug: hcw-04-integer-overflow
title: Integer overflow
objectives:
- What happens when a number does not fit?
- Which width wraps first?
concepts:
- hcw-overflow
exercises:
- key: trace
  concept: hcw-overflow
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Find the biggest value that fits
  - Add one
  - Keep only the bits that fit
  reference_answer: Find the biggest value that fits → Add one → Keep only the bits that fit
  difficulty: 2
- key: measure
  concept: hcw-overflow
  kind: check
  dimension: application
  format: numeric
  prompt: "What is 255 plus 1 in 8 bits?"
  answer: 0
  tolerance: 0
  reference_answer: "It wraps to 0."
  difficulty: 2
- key: repair
  concept: hcw-overflow
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Keep only the bits that fit"
  difficulty: 2
  format: fix
  lines:
  - "Report 256"
  - "Keep only the bits that fit"
  - The rule still needs a check
  wrong: 0
  fix: "Keep only the bits that fit"
  decoys:
  - "Widen the store silently"
  replies:
  - piece: "Widen the store silently"
    note: "An AI reports 256 for an 8-bit add. Which step fails?"
- key: decision
  concept: hcw-overflow
  kind: check
  dimension: application
  prompt: "What does overflow do?"
  reference_answer: "wraps to 0"
  difficulty: 2
  format: blanks
  text: "The answer is {{wraps to 0}}."
  decoys:
  - "stores 256"
  replies:
  - piece: "stores 256"
    note: "An AI reports 256 for an 8-bit add. Which step fails?"
- key: new-case
  concept: hcw-overflow
  kind: check
  dimension: application
  format: numeric
  prompt: "What is 127 plus 1 in 8-bit two's complement, as a signed reading?"
  answer: -128
  tolerance: 0
  reference_answer: "The high bit flips on, which reads as negative 128."
  difficulty: 2
- key: another-trace
  concept: hcw-overflow
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A high score sits at 255 in one byte and gains a point. What is stored?"
  reference_answer: "0"
  difficulty: 2
  options:
  - text: "0"
    correct: true
  - text: "256"
    note: "An AI reports 256 for an 8-bit add. Which step fails?"
- key: another-measure
  concept: hcw-overflow
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. What is 255 plus 1 in 8 bits?"
  answer: 0
  tolerance: 0
  reference_answer: "It wraps to 0."
  difficulty: 2
- key: another-repair
  concept: hcw-overflow
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. What is 127 plus 1 in 8-bit two's complement, as a signed reading?"
  answer: -128
  tolerance: 0
  reference_answer: "The high bit flips on, which reads as negative 128."
  difficulty: 2
- key: another-decision
  concept: hcw-overflow
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. What is 127 plus 1 in 8-bit two's complement, as a signed reading?"
  answer: -128
  tolerance: 0
  reference_answer: "The high bit flips on, which reads as negative 128."
  difficulty: 2
- key: another-new-case
  concept: hcw-overflow
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What is 127 plus 1 in 8-bit two's complement, as a signed reading?"
  answer: -128
  tolerance: 0
  reference_answer: "The high bit flips on, which reads as negative 128."
  difficulty: 2
- key: count
  concept: hcw-overflow
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "What is 255 plus 1 in 8 bits?"
  reference_answer: "It wraps to 0."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: hcw-overflow
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which add wraps in 8 bits?"
  reference_answer: "The extra bit has nowhere to go."
  difficulty: 2
  format: choice
  options:
  - text: "255 plus 1"
    correct: true
  - text: "100 plus 1"
    note: "The extra bit has nowhere to go."
- key: elsewhere
  concept: hcw-overflow
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What is 127 plus 1 in 8-bit two's complement, as a signed reading?"
  answer: -128
  tolerance: 0
  reference_answer: "The high bit flips on, which reads as negative 128."
  difficulty: 2
- key: first
  concept: hcw-overflow
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A counter is 15 in 4 bits and gains 1. What is stored?"
  reference_answer: "4 bits wrap at 16."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "16"
    note: "4 bits wrap at 16."
- key: sequence
  concept: hcw-overflow
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Find the biggest value that fits
  - Add one
  - Keep only the bits that fit
  reference_answer: Find the biggest value that fits → Add one → Keep only the bits that fit
  difficulty: 2
  stage: apply
---

## Integer overflow {#prediction}
<!-- locator: Integer overflow -->
<!-- concept: hcw-overflow -->
<!-- short -->

An AI adds 1 to the biggest 8-bit number and says the result is 256. What does the machine store?

### Try it
An AI adds 1 to the biggest 8-bit number and says the result is 256. What does the machine store?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-overflow -->
<!-- short -->

A fixed width wraps. 255 plus 1 in 8 bits is 0. The extra bit has nowhere to go.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-overflow -->
<!-- short -->

**An AI reports 256 for an 8-bit add. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The width is fixed. 256 does not fit, so the stored value is 0.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which width would hold 256 without wrapping?

## Integer overflow {#read}
<!-- locator: Full text -->

**An AI adds 1 to the biggest 8-bit number and says the result is 256. What does the machine store?** A fixed width wraps. 255 plus 1 in 8 bits is 0. The extra bit has nowhere to go.

1. Find the biggest value that fits
2. Add one
3. Keep only the bits that fit

**What is 255 plus 1 in 8 bits?** It wraps to 0.

The width is fixed. 256 does not fit, so the stored value is 0.

**What does overflow do?** wraps to 0

### Compare the outcomes
255 plus 1 is 256 on paper. In 8 bits it is 0. That wrap is the overflow.

**Watch for this mistake.** An AI reports 256 for an 8-bit add. Which step fails?

**Think back.** Which width would hold 256 without wrapping?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
