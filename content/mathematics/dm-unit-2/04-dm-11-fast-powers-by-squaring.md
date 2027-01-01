---
slug: dm-11-fast-powers-by-squaring
title: Fast powers by squaring
objectives:
- How do you raise a number to a large power without multiplying that many times?
- Why does squaring halve the work?
concepts:
- fast-powers
exercises:
- key: trace
  concept: fast-powers
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write the exponent in halves
  - Square to double the exponent
  - Multiply the odd leftovers
  reference_answer: Write the exponent in halves → Square to double the exponent → Multiply the odd leftovers
  difficulty: 2
- key: measure
  concept: fast-powers
  kind: check
  dimension: application
  format: numeric
  prompt: "How many squares turn 2 into 2 to the 8?"
  answer: 3
  tolerance: 0
  reference_answer: "2 to 4 to 16 to 256 is three squares."
  difficulty: 2
- key: repair
  concept: fast-powers
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Square to double the exponent"
  difficulty: 2
  format: fix
  lines:
  - "Multiply once per exponent"
  - "Square to double the exponent"
  - The rule still needs a check
  wrong: 0
  fix: "Square to double the exponent"
  decoys:
  - "Add the exponent each time"
  replies:
  - piece: "Add the exponent each time"
    note: "An AI multiplies once per exponent. Which step fails?"
- key: decision
  concept: fast-powers
  kind: check
  dimension: application
  prompt: "What does squaring do to the exponent?"
  reference_answer: "doubles it"
  difficulty: 2
  format: blanks
  text: "The answer is {{doubles it}}."
  decoys:
  - "adds one"
  replies:
  - piece: "adds one"
    note: "An AI multiplies once per exponent. Which step fails?"
- key: new-case
  concept: fast-powers
  kind: check
  dimension: application
  format: numeric
  prompt: "How many squares from 2 to 2 to the 4?"
  answer: 2
  tolerance: 0
  reference_answer: "2 squared is 4, 4 squared is 16."
  difficulty: 2
- key: another-trace
  concept: fast-powers
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A display raises 2 to the 16 to estimate seats. Which path is shorter?"
  reference_answer: "A chain of squares"
  difficulty: 2
  options:
  - text: "A chain of squares"
    correct: true
  - text: "Sixteen separate multiplies"
    note: "An AI multiplies once per exponent. Which step fails?"
- key: another-measure
  concept: fast-powers
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many squares turn 2 into 2 to the 8?"
  answer: 3
  tolerance: 0
  reference_answer: "2 to 4 to 16 to 256 is three squares."
  difficulty: 2
- key: another-repair
  concept: fast-powers
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many squares from 2 to 2 to the 4?"
  answer: 2
  tolerance: 0
  reference_answer: "2 squared is 4, 4 squared is 16."
  difficulty: 2
- key: another-decision
  concept: fast-powers
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many squares from 2 to 2 to the 4?"
  answer: 2
  tolerance: 0
  reference_answer: "2 squared is 4, 4 squared is 16."
  difficulty: 2
- key: another-new-case
  concept: fast-powers
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many squares from 2 to 2 to the 4?"
  answer: 2
  tolerance: 0
  reference_answer: "2 squared is 4, 4 squared is 16."
  difficulty: 2
- key: count
  concept: fast-powers
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many squares turn 2 into 2 to the 8?"
  reference_answer: "2 to 4 to 16 to 256 is three squares."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: fast-powers
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which path is faster for a large power?"
  reference_answer: "Squaring doubles the exponent."
  difficulty: 2
  format: choice
  options:
  - text: "A chain of squares"
    correct: true
  - text: "One multiply per exponent"
    note: "Squaring doubles the exponent."
- key: elsewhere
  concept: fast-powers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many squares from 2 to 2 to the 4?"
  answer: 2
  tolerance: 0
  reference_answer: "2 squared is 4, 4 squared is 16."
  difficulty: 2
- key: first
  concept: fast-powers
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You need 2 to the 16. How many squares from 2?"
  reference_answer: "2, 4, 16, 256, 65536 is four squares."
  difficulty: 2
  format: choice
  options:
  - text: "4"
    correct: true
  - text: "16"
    note: "2, 4, 16, 256, 65536 is four squares."
- key: sequence
  concept: fast-powers
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write the exponent in halves
  - Square to double the exponent
  - Multiply the odd leftovers
  reference_answer: Write the exponent in halves → Square to double the exponent → Multiply the odd leftovers
  difficulty: 2
  stage: apply
---

## Fast powers by squaring {#prediction}
<!-- locator: Fast powers by squaring -->
<!-- concept: fast-powers -->
<!-- short -->

An AI multiplies by 2, one hundred times, to get 2 to the 100. What shorter path uses squaring?

### Try it
An AI multiplies by 2, one hundred times, to get 2 to the 100. What shorter path uses squaring?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: fast-powers -->
<!-- short -->

Square to double the exponent. A power of 2 in the exponent becomes a chain of squares, not a chain of multiplies.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: fast-powers -->
<!-- short -->

**An AI multiplies once per exponent. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Square to double the exponent. One multiply per exponent is the long path.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which exponent is not a power of 2, so squaring alone is not enough?

## Fast powers by squaring {#read}
<!-- locator: Full text -->

**An AI multiplies by 2, one hundred times, to get 2 to the 100. What shorter path uses squaring?** Square to double the exponent. A power of 2 in the exponent becomes a chain of squares, not a chain of multiplies.

1. Write the exponent in halves
2. Square to double the exponent
3. Multiply the odd leftovers

**How many squares turn 2 into 2 to the 8?** 2 to 4 to 16 to 256 is three squares.

Square to double the exponent. One multiply per exponent is the long path.

**What does squaring do to the exponent?** doubles it

### Compare the outcomes
2 to the 8 by multiplying is 7 multiplies. By squaring it is 3. The chain is the point.

**Watch for this mistake.** An AI multiplies once per exponent. Which step fails?

**Think back.** Which exponent is not a power of 2, so squaring alone is not enough?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
