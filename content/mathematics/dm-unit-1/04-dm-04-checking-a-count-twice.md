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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Count it one way
  - Count it a second way
  - Compare and repair the mismatch
  reference_answer: Count it one way → Count it a second way → Compare and repair the mismatch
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI ships the larger number because it is bigger. Which step fails?"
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
    note: "An AI ships the larger number because it is bigger. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Two cashiers count the same drawer and disagree. Which move comes first?"
  reference_answer: "Find which bill was counted twice"
  difficulty: 2
  options:
  - text: "Find which bill was counted twice"
    correct: true
  - text: "Ship the larger total"
    note: "An AI ships the larger number because it is bigger. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Counts are 15 and 12. What is the gap?"
  answer: 3
  tolerance: 0
  reference_answer: "15 minus 12 is 3."
  difficulty: 2
- key: another-decision
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Counts are 15 and 12. What is the gap?"
  answer: 3
  tolerance: 0
  reference_answer: "15 minus 12 is 3."
  difficulty: 2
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
- key: count
  concept: overlapping-groups
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "First count is 8, second is 8. How far apart are they?"
  reference_answer: "They agree, so the gap is 0."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: overlapping-groups
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which action follows a mismatch?"
  reference_answer: "Disagreement means one method failed."
  difficulty: 2
  format: choice
  options:
  - text: "Find the double count"
    correct: true
  - text: "Ship the larger number"
    note: "Disagreement means one method failed."
- key: elsewhere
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
- key: first
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A till is counted as 40 and as 36. What is the gap you have to explain?"
  reference_answer: "The gap is the clue, not a reason to ship."
  difficulty: 2
  format: choice
  options:
  - text: "4"
    correct: true
  - text: "40"
    note: "The gap is the clue, not a reason to ship."
- key: sequence
  concept: overlapping-groups
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Count it one way
  - Count it a second way
  - Compare and repair the mismatch
  reference_answer: Count it one way → Count it a second way → Compare and repair the mismatch
  difficulty: 2
  stage: apply
---

## Checking a count twice {#prediction}
<!-- locator: Checking a count twice -->
<!-- concept: overlapping-groups -->
<!-- short -->

An AI gets 12 one way and 9 another. What should it do before shipping the number?

### Try it
An AI gets 12 one way and 9 another. What should it do before shipping the number?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: overlapping-groups -->
<!-- short -->

Count the same set a second way. If the numbers disagree, one method double-counted or missed a case.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: overlapping-groups -->
<!-- short -->

**An AI ships the larger number because it is bigger. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Repair the mismatch before shipping. The larger number is not automatically right.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What second count would make you trust the first?

## Checking a count twice {#read}
<!-- locator: Full text -->

**An AI gets 12 one way and 9 another. What should it do before shipping the number?** Count the same set a second way. If the numbers disagree, one method double-counted or missed a case.

1. Count it one way
2. Count it a second way
3. Compare and repair the mismatch

**First count is 8, second is 8. How far apart are they?** They agree, so the gap is 0.

Repair the mismatch before shipping. The larger number is not automatically right.

**What does agreement of two counts mean?** the methods match

### Compare the outcomes
12 and 9 on the same drawer. Shipping 12 hides the bill that was counted twice.

**Watch for this mistake.** An AI ships the larger number because it is bigger. Which step fails?

**Think back.** What second count would make you trust the first?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
