---
slug: hcw-03-twos-complement
title: Two's complement
objectives:
- How is a negative number stored?
- Why does adding still work?
concepts:
- hcw-twos-complement
exercises:
- key: trace
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Flip every bit
  - Add one
  - Check that adding 1 wraps to 0
  reference_answer: Flip every bit → Add one → Check that adding 1 wraps to 0
  difficulty: 2
- key: measure
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: numeric
  prompt: "In 4 bits, negative 1 read as unsigned is what?"
  answer: 15
  tolerance: 0
  reference_answer: "1111 is 15, and it means negative 1."
  difficulty: 2
- key: repair
  concept: hcw-twos-complement
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Flip the bits and add one"
  difficulty: 2
  format: fix
  lines:
  - "Store a separate minus sign"
  - "Flip the bits and add one"
  - The rule still needs a check
  wrong: 0
  fix: "Flip the bits and add one"
  decoys:
  - "Shift the bits left"
  replies:
  - piece: "Shift the bits left"
    note: "An AI stores the sign apart from the bits. Which step fails?"
- key: decision
  concept: hcw-twos-complement
  kind: check
  dimension: application
  prompt: "How do you negate?"
  reference_answer: "flip and add one"
  difficulty: 2
  format: blanks
  text: "The answer is {{flip and add one}}."
  decoys:
  - "set the high bit only"
  replies:
  - piece: "set the high bit only"
    note: "An AI stores the sign apart from the bits. Which step fails?"
- key: new-case
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: numeric
  prompt: "In 4 bits, negative 2 is which unsigned reading?"
  answer: 14
  tolerance: 0
  reference_answer: "1110 is 14."
  difficulty: 2
- key: another-trace
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A score of negative 1 is stored. Which pattern is that in 8 bits?"
  reference_answer: "All ones"
  difficulty: 2
  options:
  - text: "All ones"
    correct: true
  - text: "One followed by zeros"
    note: "An AI stores the sign apart from the bits. Which step fails?"
- key: another-measure
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. In 4 bits, negative 1 read as unsigned is what?"
  answer: 15
  tolerance: 0
  reference_answer: "1111 is 15, and it means negative 1."
  difficulty: 2
- key: another-repair
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. In 4 bits, negative 2 is which unsigned reading?"
  answer: 14
  tolerance: 0
  reference_answer: "1110 is 14."
  difficulty: 2
- key: another-decision
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. In 4 bits, negative 2 is which unsigned reading?"
  answer: 14
  tolerance: 0
  reference_answer: "1110 is 14."
  difficulty: 2
- key: another-new-case
  concept: hcw-twos-complement
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "In 4 bits, negative 2 is which unsigned reading?"
  answer: 14
  tolerance: 0
  reference_answer: "1110 is 14."
  difficulty: 2
- key: count
  concept: hcw-twos-complement
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Negative 1 in 4 bits, read as unsigned?"
  reference_answer: "1111 is 15, and it means negative 1."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{15}}"
- key: reason
  concept: hcw-twos-complement
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which rule stores a negative?"
  reference_answer: "Two's complement has no separate sign."
  difficulty: 2
  format: choice
  options:
  - text: "Flip and add one"
    correct: true
  - text: "A minus sign plus the bits"
    note: "Two's complement has no separate sign."
- key: elsewhere
  concept: hcw-twos-complement
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. In 4 bits, negative 2 is which unsigned reading?"
  answer: 14
  tolerance: 0
  reference_answer: "1110 is 14."
  difficulty: 2
- key: first
  concept: hcw-twos-complement
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Add 1 to 1111 in 4 bits. What do you get?"
  reference_answer: "It wraps, which is why negative 1 plus 1 is 0."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "16"
    note: "It wraps, which is why negative 1 plus 1 is 0."
- key: sequence
  concept: hcw-twos-complement
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Flip every bit
  - Add one
  - Check that adding 1 wraps to 0
  reference_answer: Flip every bit → Add one → Check that adding 1 wraps to 0
  difficulty: 2
  stage: apply
---

## Two's complement {#prediction}
<!-- locator: Two's complement -->
<!-- concept: hcw-twos-complement -->
<!-- short -->

An AI stores negative 1 as a minus sign and the bits of 1. What does the machine actually store?

### Try it
An AI stores negative 1 as a minus sign and the bits of 1. What does the machine actually store?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-twos-complement -->
<!-- short -->

Flip every bit and add one. Negative 1 in 8 bits is all ones, and adding 1 wraps to 0.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-twos-complement -->
<!-- short -->

**An AI stores the sign apart from the bits. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Flip and add one. A separate minus sign is not how the bits work.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What do you get if you add 1 to the bits of negative 1?

## Two's complement {#read}
<!-- locator: Full text -->

**An AI stores negative 1 as a minus sign and the bits of 1. What does the machine actually store?** Flip every bit and add one. Negative 1 in 8 bits is all ones, and adding 1 wraps to 0.

1. Flip every bit
2. Add one
3. Check that adding 1 wraps to 0

**In 4 bits, negative 1 read as unsigned is what?** 1111 is 15, and it means negative 1.

Flip and add one. A separate minus sign is not how the bits work.

**How do you negate?** flip and add one

### Compare the outcomes
A separate minus sign would break addition. Flip and add one keeps it working.

**Watch for this mistake.** An AI stores the sign apart from the bits. Which step fails?

**Think back.** What do you get if you add 1 to the bits of negative 1?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
