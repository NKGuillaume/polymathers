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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Write the cost of the smaller calls
  - Add the work done now
  - Check a proposed formula
  reference_answer: Write the cost of the smaller calls → Add the work done now → Check a proposed formula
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI ignores the recursive calls. Which step fails?"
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
    note: "An AI ignores the recursive calls. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Each pass costs one comparison plus whatever the half-size pass costs. Which formula is allowed?"
  reference_answer: "One that matches the recurrence and the base"
  difficulty: 2
  options:
  - text: "One that matches the recurrence and the base"
    correct: true
  - text: "One that matches only the base"
    note: "An AI ignores the recursive calls. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Same rule. Cost of 2?"
  answer: 1
  tolerance: 0
  reference_answer: "2 calls 1: one step."
  difficulty: 2
- key: another-decision
  concept: recurrences
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Same rule. Cost of 2?"
  answer: 1
  tolerance: 0
  reference_answer: "2 calls 1: one step."
  difficulty: 2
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
- key: count
  concept: recurrences
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Cost of 4 under the half-size rule?"
  reference_answer: "4 calls 2 calls 1: two steps."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: recurrences
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which formula can be a solution?"
  reference_answer: "Both the rule and the base must hold."
  difficulty: 2
  format: choice
  options:
  - text: "One that matches the recurrence"
    correct: true
  - text: "One that matches only n equals 1"
    note: "Both the rule and the base must hold."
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
- key: first
  concept: recurrences
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Cost is 1 plus half. Cost of 1 is 0. What is the cost of 8?"
  reference_answer: "8, 4, 2, 1 is three steps."
  difficulty: 2
  format: choice
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "8, 4, 2, 1 is three steps."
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
  reference_answer: Write the cost of the smaller calls → Add the work done now → Check a proposed formula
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
Add the smaller costs and the work now. The base case alone is not the cost.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What base case would make a proposed formula fail even if it fits n equals 4?

## Recurrences {#read}
<!-- locator: Full text -->

**An AI says a function that calls itself on half the input costs the same as one call. What is missing?** A recurrence writes the cost of n in terms of smaller costs, plus the work done now. Check a closed form by plugging it back in.

1. Write the cost of the smaller calls
2. Add the work done now
3. Check a proposed formula

**Cost is 1 plus the cost of n over 2. Cost of 1 is 0. Cost of 4?** 4 calls 2 calls 1: two steps.

Add the smaller costs and the work now. The base case alone is not the cost.

**What must a closed form match?** the recurrence and the base

### Compare the outcomes
One call is not the cost. The calls it makes are part of the bill.

**Watch for this mistake.** An AI ignores the recursive calls. Which step fails?

**Think back.** What base case would make a proposed formula fail even if it fits n equals 4?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
