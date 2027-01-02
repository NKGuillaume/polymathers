---
slug: hcw-01-bits-and-bytes
title: Bits and bytes
objectives:
- What does one bit change?
- How many bits make a byte?
concepts:
- hcw-bits
exercises:
- key: trace
  concept: hcw-bits
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Count the bits
  - Group them by 8
  - Name the byte
  reference_answer: Count the bits → Group them by 8 → Name the byte
  difficulty: 2
- key: measure
  concept: hcw-bits
  kind: check
  dimension: application
  format: numeric
  prompt: "How many bits in a byte?"
  answer: 8
  tolerance: 0
  reference_answer: "A byte is 8 bits."
  difficulty: 2
- key: repair
  concept: hcw-bits
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A byte is 8 bits"
  difficulty: 2
  format: fix
  lines:
  - "A byte is 10 bits"
  - "A byte is 8 bits"
  - The rule still needs a check
  wrong: 0
  fix: "A byte is 8 bits"
  decoys:
  - "A bit holds 8 values"
  replies:
  - piece: "A bit holds 8 values"
    note: "An AI says a byte is 10 bits. Which step fails?"
- key: decision
  concept: hcw-bits
  kind: check
  dimension: application
  prompt: "How many values does one bit have?"
  reference_answer: "2"
  difficulty: 2
  format: blanks
  text: "The answer is {{2}}."
  decoys:
  - "10"
  replies:
  - piece: "10"
    note: "An AI says a byte is 10 bits. Which step fails?"
- key: new-case
  concept: hcw-bits
  kind: check
  dimension: application
  format: numeric
  prompt: "How many different values fit in 3 bits?"
  answer: 8
  tolerance: 0
  reference_answer: "2 to the 3 is 8."
  difficulty: 2
- key: another-trace
  concept: hcw-bits
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A tracker stores steps in one byte. How many different counts can it hold?"
  reference_answer: "256"
  difficulty: 2
  options:
  - text: "256"
    correct: true
  - text: "10"
    note: "An AI says a byte is 10 bits. Which step fails?"
- key: another-measure
  concept: hcw-bits
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many bits in a byte?"
  answer: 8
  tolerance: 0
  reference_answer: "A byte is 8 bits."
  difficulty: 2
- key: another-repair
  concept: hcw-bits
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many different values fit in 3 bits?"
  answer: 8
  tolerance: 0
  reference_answer: "2 to the 3 is 8."
  difficulty: 2
- key: another-decision
  concept: hcw-bits
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many different values fit in 3 bits?"
  answer: 8
  tolerance: 0
  reference_answer: "2 to the 3 is 8."
  difficulty: 2
- key: another-new-case
  concept: hcw-bits
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many different values fit in 3 bits?"
  answer: 8
  tolerance: 0
  reference_answer: "2 to the 3 is 8."
  difficulty: 2
- key: count
  concept: hcw-bits
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many bits in a byte?"
  reference_answer: "A byte is 8 bits."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{8}}"
- key: reason
  concept: hcw-bits
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is a byte?"
  reference_answer: "A byte is 8 bits."
  difficulty: 2
  format: choice
  options:
  - text: "8 bits"
    correct: true
  - text: "10 bits"
    note: "A byte is 8 bits."
- key: elsewhere
  concept: hcw-bits
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many different values fit in 3 bits?"
  answer: 8
  tolerance: 0
  reference_answer: "2 to the 3 is 8."
  difficulty: 2
- key: first
  concept: hcw-bits
  kind: end_check
  stage: apply
  dimension: application
  prompt: "One bit flips in a score. The high bit of a byte is worth how much?"
  reference_answer: "The high bit of a byte is worth 128."
  difficulty: 2
  format: choice
  options:
  - text: "128"
    correct: true
  - text: "1"
    note: "The high bit of a byte is worth 128."
- key: sequence
  concept: hcw-bits
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Count the bits
  - Group them by 8
  - Name the byte
  reference_answer: Count the bits → Group them by 8 → Name the byte
  difficulty: 2
  stage: apply
---

## Bits and bytes {#prediction}
<!-- locator: Bits and bytes -->
<!-- concept: hcw-bits -->
<!-- short -->

An AI says a byte holds 10 bits. How many does it hold?

### Try it
An AI says a byte holds 10 bits. How many does it hold?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-bits -->
<!-- short -->

A bit is 0 or 1. A byte is 8 bits, so it holds 256 different values.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-bits -->
<!-- short -->

**An AI says a byte is 10 bits. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Eight bits, not ten. One flipped bit changes the value by a power of two.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which bit, flipped, changes the value by 1?

## Bits and bytes {#read}
<!-- locator: Full text -->

**An AI says a byte holds 10 bits. How many does it hold?** A bit is 0 or 1. A byte is 8 bits, so it holds 256 different values.

1. Count the bits
2. Group them by 8
3. Name the byte

**How many bits in a byte?** A byte is 8 bits.

Eight bits, not ten. One flipped bit changes the value by a power of two.

**How many values does one bit have?** 2

### Compare the outcomes
10 bits is not a byte. Eight bits is, and that is 256 values.

**Watch for this mistake.** An AI says a byte is 10 bits. Which step fails?

**Think back.** Which bit, flipped, changes the value by 1?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
