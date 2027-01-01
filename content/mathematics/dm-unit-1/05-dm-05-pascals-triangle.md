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
  prompt: Build the steps in order.
  items:
  - Start from the row of ones
  - Add the two parents
  - Read the entry as a combination
  reference_answer: Start from the row of ones then Add the two parents then Read the entry as a combination
  difficulty: 2
- key: measure
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  prompt: "Row 4 starts 1 4. What is the next entry if the next parent pair is 4 and 6?"
  answer: 10
  tolerance: 0
  reference_answer: "4 plus 6 is 10."
  difficulty: 2
- key: repair
  concept: pascals-triangle
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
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
    note: That is the claim that fails.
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
    note: That is the claim that fails.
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
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Start from the row of ones
  - Add the two parents
  - Read the entry as a combination
  reference_answer: Start from the row of ones then Add the two parents then Read the entry as a combination
  difficulty: 2
- key: another-measure
  concept: pascals-triangle
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Row 4 starts 1 4. What is the next entry if the next parent pair is 4 and 6?"
  answer: 10
  tolerance: 0
  reference_answer: "4 plus 6 is 10."
  difficulty: 2
- key: another-repair
  concept: pascals-triangle
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Add the two parents"
  difficulty: 2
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
    note: That is the claim that fails.
- key: another-decision
  concept: pascals-triangle
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What does the entry count?"
  reference_answer: "ways to choose"
  difficulty: 2
  text: "The answer is {{ways to choose}}."
  decoys:
  - "ways to arrange only"
  replies:
  - piece: "ways to arrange only"
    note: That is the claim that fails.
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
- key: end-apply
  concept: pascals-triangle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Parents are 3 and 3. What is the child?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 3 is 6."
  difficulty: 2
- key: end-distinguish
  concept: pascals-triangle
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which rule builds the next row?"
  options:
  - text: "Sum of the two above"
    correct: true
  - text: "Product of the two above"
    note: That is the claim that fails.
  reference_answer: "Sum of the two above"
  difficulty: 2
- key: end-transfer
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
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: pascals-triangle -->
<!-- short -->

An AI says each entry is the product of the two above it. What is the real rule?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: pascals-triangle -->
<!-- short -->

Each entry is the sum of the two above it. The entry in row n, position k, counts ways to choose k of n.

### Follow the steps
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: pascals-triangle -->
<!-- short -->

**An AI multiplies the two parents. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: pascals-triangle -->

Each entry is the sum of the two above it. The entry in row n, position k, counts ways to choose k of n.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: pascals-triangle -->

When would this rule fail on a case the lesson did not show?
