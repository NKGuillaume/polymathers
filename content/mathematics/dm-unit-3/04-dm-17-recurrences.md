---
slug: dm-17-recurrences
title: Recurrences
objectives:
- How do you write a cost that calls itself?
- How do you check a proposed closed form?
concepts:
- recurrences
exercises:
- key: trace
  concept: recurrences
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Write the cost of the smaller calls
  - Add the work done now
  - Check a proposed formula
  reference_answer: Write the cost of the smaller calls then Add the work done now then Check a proposed formula
  difficulty: 2
- key: measure
  concept: recurrences
  kind: check
  dimension: application
  format: numeric
  prompt: "Cost is 1 plus the cost of n over 2. Cost of 1 is 0. Cost of 4?"
  answer: 2
  tolerance: 0
  reference_answer: "4 calls 2 calls 1: two steps."
  difficulty: 2
- key: repair
  concept: recurrences
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Add the smaller costs and the work now"
  difficulty: 2
  format: fix
  lines:
  - "Ignore the recursive calls"
  - "Add the smaller costs and the work now"
  - The rule still needs a check
  wrong: 0
  fix: "Add the smaller costs and the work now"
  decoys:
  - "Use only the base case"
  replies:
  - piece: "Use only the base case"
    note: That is the claim that fails.
- key: decision
  concept: recurrences
  kind: check
  dimension: application
  prompt: "What must a closed form match?"
  reference_answer: "the recurrence and the base"
  difficulty: 2
  format: blanks
  text: "The answer is {{the recurrence and the base}}."
  decoys:
  - "only the base"
  replies:
  - piece: "only the base"
    note: That is the claim that fails.
- key: new-case
  concept: recurrences
  kind: check
  dimension: application
  format: numeric
  prompt: "Same rule. Cost of 2?"
  answer: 1
  tolerance: 0
  reference_answer: "2 calls 1: one step."
  difficulty: 2
- key: another-trace
  concept: recurrences
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Write the cost of the smaller calls
  - Add the work done now
  - Check a proposed formula
  reference_answer: Write the cost of the smaller calls then Add the work done now then Check a proposed formula
  difficulty: 2
- key: another-measure
  concept: recurrences
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Cost is 1 plus the cost of n over 2. Cost of 1 is 0. Cost of 4?"
  answer: 2
  tolerance: 0
  reference_answer: "4 calls 2 calls 1: two steps."
  difficulty: 2
- key: another-repair
  concept: recurrences
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Add the smaller costs and the work now"
  difficulty: 2
  lines:
  - "Ignore the recursive calls"
  - "Add the smaller costs and the work now"
  - The rule still needs a check
  wrong: 0
  fix: "Add the smaller costs and the work now"
  decoys:
  - "Use only the base case"
  replies:
  - piece: "Use only the base case"
    note: That is the claim that fails.
- key: another-decision
  concept: recurrences
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What must a closed form match?"
  reference_answer: "the recurrence and the base"
  difficulty: 2
  text: "The answer is {{the recurrence and the base}}."
  decoys:
  - "only the base"
  replies:
  - piece: "only the base"
    note: That is the claim that fails.
- key: another-new-case
  concept: recurrences
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Same rule. Cost of 2?"
  answer: 1
  tolerance: 0
  reference_answer: "2 calls 1: one step."
  difficulty: 2
- key: first
  concept: recurrences
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Same rule. Cost of 2?"
  answer: 1
  tolerance: 0
  reference_answer: "2 calls 1: one step."
  difficulty: 2
- key: reason
  concept: recurrences
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which formula can be a solution?"
  options:
  - text: "One that matches the recurrence"
    correct: true
  - text: "One that matches only n equals 1"
    note: That is the claim that fails.
  reference_answer: "One that matches the recurrence"
  difficulty: 2
- key: elsewhere
  concept: recurrences
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Same rule. Cost of 2?"
  answer: 1
  tolerance: 0
  reference_answer: "2 calls 1: one step."
  difficulty: 2
- key: count
  concept: recurrences
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Cost is 1 plus the cost of n over 2. Cost of 1 is 0. Cost of 4?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: sequence
  concept: recurrences
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Write the cost of the smaller calls
  - Add the work done now
  - Check a proposed formula
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Recurrences {#prediction}
<!-- locator: Recurrences -->
<!-- concept: recurrences -->
<!-- short -->

An AI says a function that calls itself on half the input costs the same as one call. What is missing?

### Try it
An AI says a function that calls itself on half the input costs the same as one call. What is missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: recurrences -->
<!-- short -->

A recurrence writes the cost of n in terms of smaller costs, plus the work done now. Check a closed form by plugging it back in.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: recurrences -->
<!-- short -->

**An AI ignores the recursive calls. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A recurrence writes the cost of n in terms of smaller costs, plus the work done now. Check a closed form by plugging it back in.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Recurrences {#read}
<!-- locator: Full text -->

**An AI says a function that calls itself on half the input costs the same as one call. What is missing?** A recurrence writes the cost of n in terms of smaller costs, plus the work done now. Check a closed form by plugging it back in.

An AI ignores the recursive calls. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
