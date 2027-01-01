---
slug: dm-02-counting-the-opposite
title: Counting the opposite
objectives:
- When is the opposite easier to count?
- How do you recover the original count?
concepts:
- counting-the-opposite
exercises:
- key: trace
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Count the whole set
  - Count the unwanted cases
  - Subtract
  reference_answer: Count the whole set then Count the unwanted cases then Subtract
  difficulty: 2
- key: measure
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: numeric
  prompt: "10 codes, 3 too short. How many are long enough?"
  answer: 7
  tolerance: 0
  reference_answer: "10 minus 3 is 7."
  difficulty: 2
- key: repair
  concept: counting-the-opposite
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Subtract the unwanted from the whole"
  difficulty: 2
  format: fix
  lines:
  - "Subtract the wanted from the wanted"
  - "Subtract the unwanted from the whole"
  - The rule still needs a check
  wrong: 0
  fix: "Subtract the unwanted from the whole"
  decoys:
  - "Add the unwanted twice"
  replies:
  - piece: "Add the unwanted twice"
    note: That is the claim that fails.
- key: decision
  concept: counting-the-opposite
  kind: check
  dimension: application
  prompt: "When is the opposite the better count?"
  reference_answer: "the unwanted list is short"
  difficulty: 2
  format: blanks
  text: "The answer is {{the unwanted list is short}}."
  decoys:
  - "the wanted list is short"
  replies:
  - piece: "the wanted list is short"
    note: That is the claim that fails.
- key: new-case
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: numeric
  prompt: "20 tickets, 4 already drawn. How many remain?"
  answer: 16
  tolerance: 0
  reference_answer: "20 minus 4 is 16."
  difficulty: 2
- key: another-trace
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Count the whole set
  - Count the unwanted cases
  - Subtract
  reference_answer: Count the whole set then Count the unwanted cases then Subtract
  difficulty: 2
- key: another-measure
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 10 codes, 3 too short. How many are long enough?"
  answer: 7
  tolerance: 0
  reference_answer: "10 minus 3 is 7."
  difficulty: 2
- key: another-repair
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Subtract the unwanted from the whole"
  difficulty: 2
  lines:
  - "Subtract the wanted from the wanted"
  - "Subtract the unwanted from the whole"
  - The rule still needs a check
  wrong: 0
  fix: "Subtract the unwanted from the whole"
  decoys:
  - "Add the unwanted twice"
  replies:
  - piece: "Add the unwanted twice"
    note: That is the claim that fails.
- key: another-decision
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "When is the opposite the better count?"
  reference_answer: "the unwanted list is short"
  difficulty: 2
  text: "The answer is {{the unwanted list is short}}."
  decoys:
  - "the wanted list is short"
  replies:
  - piece: "the wanted list is short"
    note: That is the claim that fails.
- key: another-new-case
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "20 tickets, 4 already drawn. How many remain?"
  answer: 16
  tolerance: 0
  reference_answer: "20 minus 4 is 16."
  difficulty: 2
- key: first
  concept: counting-the-opposite
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. 20 tickets, 4 already drawn. How many remain?"
  answer: 16
  tolerance: 0
  reference_answer: "20 minus 4 is 16."
  difficulty: 2
- key: reason
  concept: counting-the-opposite
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which subtraction recovers the wanted count?"
  options:
  - text: "Whole minus unwanted"
    correct: true
  - text: "Wanted minus wanted"
    note: That is the claim that fails.
  reference_answer: "Whole minus unwanted"
  difficulty: 2
- key: elsewhere
  concept: counting-the-opposite
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 20 tickets, 4 already drawn. How many remain?"
  answer: 16
  tolerance: 0
  reference_answer: "20 minus 4 is 16."
  difficulty: 2
- key: count
  concept: counting-the-opposite
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "10 codes, 3 too short. How many are long enough?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{7}}"
- key: sequence
  concept: counting-the-opposite
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Count the whole set
  - Count the unwanted cases
  - Subtract
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Counting the opposite {#prediction}
<!-- locator: Counting the opposite -->
<!-- concept: counting-the-opposite -->
<!-- short -->

An AI tries to list every bad password. What would be faster to count?

### Try it
An AI tries to list every bad password. What would be faster to count?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: counting-the-opposite -->
<!-- short -->

Count the whole set, count the cases you do not want, and subtract. The opposite is sometimes the short list.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: counting-the-opposite -->
<!-- short -->

**An AI subtracts the wanted cases from the wanted cases. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Count the whole set, count the cases you do not want, and subtract. The opposite is sometimes the short list.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Counting the opposite {#read}
<!-- locator: Full text -->

**An AI tries to list every bad password. What would be faster to count?** Count the whole set, count the cases you do not want, and subtract. The opposite is sometimes the short list.

An AI subtracts the wanted cases from the wanted cases. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
