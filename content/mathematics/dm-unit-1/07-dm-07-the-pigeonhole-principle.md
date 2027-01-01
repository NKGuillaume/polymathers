---
slug: dm-07-the-pigeonhole-principle
title: The pigeonhole principle
objectives:
- When must a repeat happen?
- How do you prove it without finding the pair?
concepts:
- pigeonhole-principle
exercises:
- key: trace
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Count the items
  - Count the boxes
  - Compare and conclude a repeat
  reference_answer: Count the items then Count the boxes then Compare and conclude a repeat
  difficulty: 2
- key: measure
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: numeric
  prompt: "How many people force two to share a birth month?"
  answer: 13
  tolerance: 0
  reference_answer: "12 months, so 13 forces a share."
  difficulty: 2
- key: repair
  concept: pigeonhole-principle
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "More items than boxes forces a share"
  difficulty: 2
  format: fix
  lines:
  - "You must name the pair"
  - "More items than boxes forces a share"
  - The rule still needs a check
  wrong: 0
  fix: "More items than boxes forces a share"
  decoys:
  - "Equal counts force a share"
  replies:
  - piece: "Equal counts force a share"
    note: That is the claim that fails.
- key: decision
  concept: pigeonhole-principle
  kind: check
  dimension: application
  prompt: "What forces the repeat?"
  reference_answer: "more items than boxes"
  difficulty: 2
  format: blanks
  text: "The answer is {{more items than boxes}}."
  decoys:
  - "naming the pair"
  replies:
  - piece: "naming the pair"
    note: That is the claim that fails.
- key: new-case
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: numeric
  prompt: "5 pigeonholes. How many pigeons force a share?"
  answer: 6
  tolerance: 0
  reference_answer: "5 holes, so 6 forces a share."
  difficulty: 2
- key: another-trace
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Count the items
  - Count the boxes
  - Compare and conclude a repeat
  reference_answer: Count the items then Count the boxes then Compare and conclude a repeat
  difficulty: 2
- key: another-measure
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. How many people force two to share a birth month?"
  answer: 13
  tolerance: 0
  reference_answer: "12 months, so 13 forces a share."
  difficulty: 2
- key: another-repair
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "More items than boxes forces a share"
  difficulty: 2
  lines:
  - "You must name the pair"
  - "More items than boxes forces a share"
  - The rule still needs a check
  wrong: 0
  fix: "More items than boxes forces a share"
  decoys:
  - "Equal counts force a share"
  replies:
  - piece: "Equal counts force a share"
    note: That is the claim that fails.
- key: another-decision
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What forces the repeat?"
  reference_answer: "more items than boxes"
  difficulty: 2
  text: "The answer is {{more items than boxes}}."
  decoys:
  - "naming the pair"
  replies:
  - piece: "naming the pair"
    note: That is the claim that fails.
- key: another-new-case
  concept: pigeonhole-principle
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "5 pigeonholes. How many pigeons force a share?"
  answer: 6
  tolerance: 0
  reference_answer: "5 holes, so 6 forces a share."
  difficulty: 2
- key: first
  concept: pigeonhole-principle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. 5 pigeonholes. How many pigeons force a share?"
  answer: 6
  tolerance: 0
  reference_answer: "5 holes, so 6 forces a share."
  difficulty: 2
- key: reason
  concept: pigeonhole-principle
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which claim is the principle?"
  options:
  - text: "More items than boxes"
    correct: true
  - text: "Name the pair first"
    note: That is the claim that fails.
  reference_answer: "More items than boxes"
  difficulty: 2
- key: elsewhere
  concept: pigeonhole-principle
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 5 pigeonholes. How many pigeons force a share?"
  answer: 6
  tolerance: 0
  reference_answer: "5 holes, so 6 forces a share."
  difficulty: 2
- key: count
  concept: pigeonhole-principle
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many people force two to share a birth month?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{13}}"
- key: sequence
  concept: pigeonhole-principle
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Count the items
  - Count the boxes
  - Compare and conclude a repeat
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## The pigeonhole principle {#prediction}
<!-- locator: The pigeonhole principle -->
<!-- concept: pigeonhole-principle -->
<!-- short -->

An AI says 13 people can all have different birth months. What forces a shared month?

### Try it
An AI says 13 people can all have different birth months. What forces a shared month?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: pigeonhole-principle -->
<!-- short -->

If you have more items than boxes, at least one box holds two. You do not need to find which pair.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: pigeonhole-principle -->
<!-- short -->

**An AI says you must name the pair. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
If you have more items than boxes, at least one box holds two. You do not need to find which pair.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## The pigeonhole principle {#read}
<!-- locator: Full text -->

**An AI says 13 people can all have different birth months. What forces a shared month?** If you have more items than boxes, at least one box holds two. You do not need to find which pair.

An AI says you must name the pair. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
