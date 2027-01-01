---
slug: dm-14-logarithms
title: Logarithms counting halvings
objectives:
- How many times can you halve a number before it reaches 1?
- What does that count say about the work?
concepts:
- counting-halvings
exercises:
- key: trace
  concept: counting-halvings
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start with the size
  - Halve and count
  - Stop at 1
  reference_answer: Start with the size → Halve and count → Stop at 1
  difficulty: 2
- key: measure
  concept: counting-halvings
  kind: check
  dimension: application
  format: numeric
  prompt: "How many halvings turn 16 into 1?"
  answer: 4
  tolerance: 0
  reference_answer: "16, 8, 4, 2, 1 is four halvings."
  difficulty: 2
- key: repair
  concept: counting-halvings
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Count the halvings"
  difficulty: 2
  format: fix
  lines:
  - "Count every item"
  - "Count the halvings"
  - The rule still needs a check
  wrong: 0
  fix: "Count the halvings"
  decoys:
  - "Square the size"
  replies:
  - piece: "Square the size"
    note: "An AI counts every item. Which step fails?"
- key: decision
  concept: counting-halvings
  kind: check
  dimension: application
  prompt: "What does doubling the input add?"
  reference_answer: "one more halving"
  difficulty: 2
  format: blanks
  text: "The answer is {{one more halving}}."
  decoys:
  - "twice the work"
  replies:
  - piece: "twice the work"
    note: "An AI counts every item. Which step fails?"
- key: new-case
  concept: counting-halvings
  kind: check
  dimension: application
  format: numeric
  prompt: "How many halvings turn 8 into 1?"
  answer: 3
  tolerance: 0
  reference_answer: "8, 4, 2, 1 is three halvings."
  difficulty: 2
- key: another-trace
  concept: counting-halvings
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A finder halves a sorted shelf. 64 names. Which count is the worst case?"
  reference_answer: "Six halvings"
  difficulty: 2
  options:
  - text: "Six halvings"
    correct: true
  - text: "Sixty-four comparisons"
    note: "An AI counts every item. Which step fails?"
- key: another-measure
  concept: counting-halvings
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many halvings turn 16 into 1?"
  answer: 4
  tolerance: 0
  reference_answer: "16, 8, 4, 2, 1 is four halvings."
  difficulty: 2
- key: another-repair
  concept: counting-halvings
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. How many halvings turn 8 into 1?"
  answer: 3
  tolerance: 0
  reference_answer: "8, 4, 2, 1 is three halvings."
  difficulty: 2
- key: another-decision
  concept: counting-halvings
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. How many halvings turn 8 into 1?"
  answer: 3
  tolerance: 0
  reference_answer: "8, 4, 2, 1 is three halvings."
  difficulty: 2
- key: another-new-case
  concept: counting-halvings
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "How many halvings turn 8 into 1?"
  answer: 3
  tolerance: 0
  reference_answer: "8, 4, 2, 1 is three halvings."
  difficulty: 2
- key: count
  concept: counting-halvings
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many halvings turn 16 into 1?"
  reference_answer: "16, 8, 4, 2, 1 is four halvings."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: counting-halvings
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which count fits a sorted search?"
  reference_answer: "Doubling adds one halving."
  difficulty: 2
  format: choice
  options:
  - text: "The number of halvings"
    correct: true
  - text: "The number of items"
    note: "Doubling adds one halving."
- key: elsewhere
  concept: counting-halvings
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. How many halvings turn 8 into 1?"
  answer: 3
  tolerance: 0
  reference_answer: "8, 4, 2, 1 is three halvings."
  difficulty: 2
- key: first
  concept: counting-halvings
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A phone book of 32 names is halved each guess. How many guesses reach one name?"
  reference_answer: "32, 16, 8, 4, 2, 1 is five halvings."
  difficulty: 2
  format: choice
  options:
  - text: "5"
    correct: true
  - text: "32"
    note: "32, 16, 8, 4, 2, 1 is five halvings."
- key: sequence
  concept: counting-halvings
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start with the size
  - Halve and count
  - Stop at 1
  reference_answer: Start with the size → Halve and count → Stop at 1
  difficulty: 2
  stage: apply
---

## Logarithms counting halvings {#prediction}
<!-- locator: Logarithms counting halvings -->
<!-- concept: counting-halvings -->
<!-- short -->

An AI says searching 1000 sorted names takes 1000 steps. How many halvings does it really take?

### Try it
An AI says searching 1000 sorted names takes 1000 steps. How many halvings does it really take?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: counting-halvings -->
<!-- short -->

A logarithm counts halvings. Doubling the input adds one halving, not a doubling of the work.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: counting-halvings -->
<!-- short -->

**An AI counts every item. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Count the halvings. Counting every item is the long path.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What input size would make the halving count equal the item count?

## Logarithms counting halvings {#read}
<!-- locator: Full text -->

**An AI says searching 1000 sorted names takes 1000 steps. How many halvings does it really take?** A logarithm counts halvings. Doubling the input adds one halving, not a doubling of the work.

1. Start with the size
2. Halve and count
3. Stop at 1

**How many halvings turn 16 into 1?** 16, 8, 4, 2, 1 is four halvings.

Count the halvings. Counting every item is the long path.

**What does doubling the input add?** one more halving

### Compare the outcomes
1000 names do not take 1000 steps. Ten halvings cover 1024.

**Watch for this mistake.** An AI counts every item. Which step fails?

**Think back.** What input size would make the halving count equal the item count?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
