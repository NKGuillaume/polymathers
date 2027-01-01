---
slug: dm-04-checking-a-count-twice
title: Checking a count twice
objectives:
- When do two counts of the same set disagree?
- Which count should you trust?
concepts:
- overlapping-groups
exercises:
- key: trace
  concept: overlapping-groups
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Count it one way
  - Count it a second way
  - Compare and repair the mismatch
  reference_answer: Count it one way then Count it a second way then Compare and repair the mismatch
  difficulty: 2
- key: measure
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  prompt: "First count is 8, second is 8. How far apart are they?"
  answer: 0
  tolerance: 0
  reference_answer: "They agree, so the gap is 0."
  difficulty: 2
- key: repair
  concept: overlapping-groups
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Repair the mismatch before shipping"
  difficulty: 2
  format: fix
  lines:
  - "Ship the larger number"
  - "Repair the mismatch before shipping"
  - The rule still needs a check
  wrong: 0
  fix: "Repair the mismatch before shipping"
  decoys:
  - "Average the two numbers"
  replies:
  - piece: "Average the two numbers"
    note: That is the claim that fails.
- key: decision
  concept: overlapping-groups
  kind: check
  dimension: application
  prompt: "What does agreement of two counts mean?"
  reference_answer: "the methods match"
  difficulty: 2
  format: blanks
  text: "The answer is {{the methods match}}."
  decoys:
  - "the larger one wins"
  replies:
  - piece: "the larger one wins"
    note: That is the claim that fails.
- key: new-case
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  prompt: "Counts are 15 and 12. What is the gap?"
  answer: 3
  tolerance: 0
  reference_answer: "15 minus 12 is 3."
  difficulty: 2
- key: another-trace
  concept: overlapping-groups
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Count it one way
  - Count it a second way
  - Compare and repair the mismatch
  reference_answer: Count it one way then Count it a second way then Compare and repair the mismatch
  difficulty: 2
- key: another-measure
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. First count is 8, second is 8. How far apart are they?"
  answer: 0
  tolerance: 0
  reference_answer: "They agree, so the gap is 0."
  difficulty: 2
- key: another-repair
  concept: overlapping-groups
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Repair the mismatch before shipping"
  difficulty: 2
  lines:
  - "Ship the larger number"
  - "Repair the mismatch before shipping"
  - The rule still needs a check
  wrong: 0
  fix: "Repair the mismatch before shipping"
  decoys:
  - "Average the two numbers"
  replies:
  - piece: "Average the two numbers"
    note: That is the claim that fails.
- key: another-decision
  concept: overlapping-groups
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What does agreement of two counts mean?"
  reference_answer: "the methods match"
  difficulty: 2
  text: "The answer is {{the methods match}}."
  decoys:
  - "the larger one wins"
  replies:
  - piece: "the larger one wins"
    note: That is the claim that fails.
- key: another-new-case
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Counts are 15 and 12. What is the gap?"
  answer: 3
  tolerance: 0
  reference_answer: "15 minus 12 is 3."
  difficulty: 2
- key: end-apply
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Counts are 15 and 12. What is the gap?"
  answer: 3
  tolerance: 0
  reference_answer: "15 minus 12 is 3."
  difficulty: 2
- key: end-distinguish
  concept: overlapping-groups
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which action follows a mismatch?"
  options:
  - text: "Find the double count"
    correct: true
  - text: "Ship the larger number"
    note: That is the claim that fails.
  reference_answer: "Find the double count"
  difficulty: 2
- key: end-transfer
  concept: overlapping-groups
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Counts are 15 and 12. What is the gap?"
  answer: 3
  tolerance: 0
  reference_answer: "15 minus 12 is 3."
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: overlapping-groups -->
<!-- short -->

An AI gets 12 one way and 9 another. What should it do before shipping the number?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: overlapping-groups -->
<!-- short -->

Count the same set a second way. If the numbers disagree, one method double-counted or missed a case.

### Follow the steps
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: overlapping-groups -->
<!-- short -->

**An AI ships the larger number because it is bigger. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: overlapping-groups -->

Count the same set a second way. If the numbers disagree, one method double-counted or missed a case.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: overlapping-groups -->

When would this rule fail on a case the lesson did not show?
