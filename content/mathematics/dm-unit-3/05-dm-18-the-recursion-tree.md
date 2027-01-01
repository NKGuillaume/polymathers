---
slug: dm-18-the-recursion-tree
title: The recursion tree
objectives:
- What does one level of the tree cost?
- How do you add the levels?
concepts:
- recursion-tree
exercises:
- key: trace
  concept: recursion-tree
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Draw every call
  - Add the work at one level
  - Add the levels
  reference_answer: Draw every call then Add the work at one level then Add the levels
  difficulty: 2
- key: measure
  concept: recursion-tree
  kind: check
  dimension: application
  format: numeric
  prompt: "Two calls per level, 3 levels, 1 unit each. Total?"
  answer: 7
  tolerance: 0
  reference_answer: "1 plus 2 plus 4 is 7."
  difficulty: 2
- key: repair
  concept: recursion-tree
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Add every branch at every level"
  difficulty: 2
  format: fix
  lines:
  - "Count one branch"
  - "Add every branch at every level"
  - The rule still needs a check
  wrong: 0
  fix: "Add every branch at every level"
  decoys:
  - "Count only the leaves"
  replies:
  - piece: "Count only the leaves"
    note: That is the claim that fails.
- key: decision
  concept: recursion-tree
  kind: check
  dimension: application
  prompt: "What is the total cost?"
  reference_answer: "the sum of the levels"
  difficulty: 2
  format: blanks
  text: "The answer is {{the sum of the levels}}."
  decoys:
  - "one branch"
  replies:
  - piece: "one branch"
    note: That is the claim that fails.
- key: new-case
  concept: recursion-tree
  kind: check
  dimension: application
  format: numeric
  prompt: "One call splits into 2, each of cost 1, plus the root cost 1. Total?"
  answer: 3
  tolerance: 0
  reference_answer: "1 plus 2 is 3."
  difficulty: 2
- key: another-trace
  concept: recursion-tree
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Draw every call
  - Add the work at one level
  - Add the levels
  reference_answer: Draw every call then Add the work at one level then Add the levels
  difficulty: 2
- key: another-measure
  concept: recursion-tree
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two calls per level, 3 levels, 1 unit each. Total?"
  answer: 7
  tolerance: 0
  reference_answer: "1 plus 2 plus 4 is 7."
  difficulty: 2
- key: another-repair
  concept: recursion-tree
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Add every branch at every level"
  difficulty: 2
  lines:
  - "Count one branch"
  - "Add every branch at every level"
  - The rule still needs a check
  wrong: 0
  fix: "Add every branch at every level"
  decoys:
  - "Count only the leaves"
  replies:
  - piece: "Count only the leaves"
    note: That is the claim that fails.
- key: another-decision
  concept: recursion-tree
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What is the total cost?"
  reference_answer: "the sum of the levels"
  difficulty: 2
  text: "The answer is {{the sum of the levels}}."
  decoys:
  - "one branch"
  replies:
  - piece: "one branch"
    note: That is the claim that fails.
- key: another-new-case
  concept: recursion-tree
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One call splits into 2, each of cost 1, plus the root cost 1. Total?"
  answer: 3
  tolerance: 0
  reference_answer: "1 plus 2 is 3."
  difficulty: 2
- key: first
  concept: recursion-tree
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. One call splits into 2, each of cost 1, plus the root cost 1. Total?"
  answer: 3
  tolerance: 0
  reference_answer: "1 plus 2 is 3."
  difficulty: 2
- key: reason
  concept: recursion-tree
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which picture is the cost?"
  options:
  - text: "Every level added"
    correct: true
  - text: "One branch only"
    note: That is the claim that fails.
  reference_answer: "Every level added"
  difficulty: 2
- key: elsewhere
  concept: recursion-tree
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One call splits into 2, each of cost 1, plus the root cost 1. Total?"
  answer: 3
  tolerance: 0
  reference_answer: "1 plus 2 is 3."
  difficulty: 2
- key: count
  concept: recursion-tree
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two calls per level, 3 levels, 1 unit each. Total?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{7}}"
- key: sequence
  concept: recursion-tree
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Draw every call
  - Add the work at one level
  - Add the levels
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## The recursion tree {#prediction}
<!-- locator: The recursion tree -->
<!-- concept: recursion-tree -->
<!-- short -->

An AI draws one branch and calls it the whole cost. What did the other branches do?

### Try it
An AI draws one branch and calls it the whole cost. What did the other branches do?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: recursion-tree -->
<!-- short -->

Each call splits into smaller calls. A level's cost is the sum of the work at that level. The total is the sum of the levels.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: recursion-tree -->
<!-- short -->

**An AI counts one branch. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Each call splits into smaller calls. A level's cost is the sum of the work at that level. The total is the sum of the levels.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## The recursion tree {#read}
<!-- locator: Full text -->

**An AI draws one branch and calls it the whole cost. What did the other branches do?** Each call splits into smaller calls. A level's cost is the sum of the work at that level. The total is the sum of the levels.

An AI counts one branch. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
