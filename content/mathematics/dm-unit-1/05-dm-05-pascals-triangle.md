---
slug: dm-05-pascals-triangle
title: Pascal's triangle
objectives:
- How does one row build the next?
- What does an entry count?
concepts:
- pascals-triangle
exercises:
- key: trace
  concept: pascals-triangle
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start from the row of ones
  - Add the two parents
  - Read the entry as a combination
  reference_answer: Start from the row of ones → Add the two parents → Read the entry as a combination
  difficulty: 2
- key: measure
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  prompt: "Parents are 4 and 6. What is the child?"
  answer: 10
  tolerance: 0
  reference_answer: "4 plus 6 is 10."
  difficulty: 2
- key: repair
  concept: pascals-triangle
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Add the two parents"
  difficulty: 2
  format: fix
  lines:
  - "Multiply the two parents"
  - "Add the two parents"
  - The rule still needs a check
  wrong: 0
  fix: "Add the two parents"
  decoys:
  - "Subtract the two parents"
  replies:
  - piece: "Subtract the two parents"
    note: "An AI multiplies the two parents. Which step fails?"
- key: decision
  concept: pascals-triangle
  kind: check
  dimension: application
  prompt: "What does the entry count?"
  reference_answer: "ways to choose"
  difficulty: 2
  format: blanks
  text: "The answer is {{ways to choose}}."
  decoys:
  - "ways to arrange only"
  replies:
  - piece: "ways to arrange only"
    note: "An AI multiplies the two parents. Which step fails?"
- key: new-case
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  prompt: "Parents are 3 and 3. What is the child?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 3 is 6."
  difficulty: 2
- key: another-trace
  concept: pascals-triangle
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The raffle prints a triangle of prize counts. Each cell is built from the two above it. Which operation fills the cell?"
  reference_answer: "Add the two entries above"
  difficulty: 2
  options:
  - text: "Add the two entries above"
    correct: true
  - text: "Multiply the two entries above"
    note: "An AI multiplies the two parents. Which step fails?"
- key: another-measure
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Parents are 4 and 6. What is the child?"
  answer: 10
  tolerance: 0
  reference_answer: "4 plus 6 is 10."
  difficulty: 2
- key: another-repair
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Parents are 3 and 3. What is the child?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 3 is 6."
  difficulty: 2
- key: another-decision
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Parents are 3 and 3. What is the child?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 3 is 6."
  difficulty: 2
- key: another-new-case
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Parents are 3 and 3. What is the child?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 3 is 6."
  difficulty: 2
- key: count
  concept: pascals-triangle
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Parents are 4 and 6. What is the child?"
  reference_answer: "4 plus 6 is 10."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{10}}"
- key: reason
  concept: pascals-triangle
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which rule builds the next row?"
  reference_answer: "Pascal adds the parents."
  difficulty: 2
  format: choice
  options:
  - text: "Sum of the two above"
    correct: true
  - text: "Product of the two above"
    note: "Pascal adds the parents."
- key: elsewhere
  concept: pascals-triangle
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Parents are 3 and 3. What is the child?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 3 is 6."
  difficulty: 2
- key: first
  concept: pascals-triangle
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A menu row has parents 2 and 3. What number sits under them?"
  reference_answer: "The child is the sum, and it counts a combination."
  difficulty: 2
  format: choice
  options:
  - text: "5"
    correct: true
  - text: "6"
    note: "The child is the sum, and it counts a combination."
- key: sequence
  concept: pascals-triangle
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start from the row of ones
  - Add the two parents
  - Read the entry as a combination
  reference_answer: Start from the row of ones → Add the two parents → Read the entry as a combination
  difficulty: 2
  stage: apply
---

## Pascal's triangle {#prediction}
<!-- locator: Pascal's triangle -->
<!-- concept: pascals-triangle -->
<!-- short -->

An AI says each entry is the product of the two above it. What is the real rule?

### Try it
An AI says each entry is the product of the two above it. What is the real rule?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: pascals-triangle -->
<!-- short -->

Each entry is the sum of the two above it. The entry in row n, position k, counts ways to choose k of n.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: pascals-triangle -->
<!-- short -->

**An AI multiplies the two parents. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Add the two parents. Multiplying them does not count combinations.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which row would break if you multiplied the parents instead of adding them?

## Pascal's triangle {#read}
<!-- locator: Full text -->

**An AI says each entry is the product of the two above it. What is the real rule?** Each entry is the sum of the two above it. The entry in row n, position k, counts ways to choose k of n.

1. Start from the row of ones
2. Add the two parents
3. Read the entry as a combination

**Parents are 4 and 6. What is the child?** 4 plus 6 is 10.

Add the two parents. Multiplying them does not count combinations.

**What does the entry count?** ways to choose

### Compare the outcomes
Row 1 2 1. The middle child of 1 and 2 is 3, not 2. The product is the mistake.

**Watch for this mistake.** An AI multiplies the two parents. Which step fails?

**Think back.** Which row would break if you multiplied the parents instead of adding them?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
