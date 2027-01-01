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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Draw every call
  - Add the work at one level
  - Add the levels
  reference_answer: Draw every call → Add the work at one level → Add the levels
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI counts one branch. Which step fails?"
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
    note: "An AI counts one branch. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Each call splits in two and every call costs 1. Which total is right?"
  reference_answer: "The sum of every level"
  difficulty: 2
  options:
  - text: "The sum of every level"
    correct: true
  - text: "The cost of one branch"
    note: "An AI counts one branch. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. One call splits into 2, each of cost 1, plus the root cost 1. Total?"
  answer: 3
  tolerance: 0
  reference_answer: "1 plus 2 is 3."
  difficulty: 2
- key: another-decision
  concept: recursion-tree
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One call splits into 2, each of cost 1, plus the root cost 1. Total?"
  answer: 3
  tolerance: 0
  reference_answer: "1 plus 2 is 3."
  difficulty: 2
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
- key: count
  concept: recursion-tree
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two calls per level, 3 levels, 1 unit each. Total?"
  reference_answer: "1 plus 2 plus 4 is 7."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{7}}"
- key: reason
  concept: recursion-tree
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which picture is the cost?"
  reference_answer: "The tree is the sum of its levels."
  difficulty: 2
  format: choice
  options:
  - text: "Every level added"
    correct: true
  - text: "One branch only"
    note: "The tree is the sum of its levels."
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
- key: first
  concept: recursion-tree
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Root costs 1, two children cost 1 each. What is the tree?"
  reference_answer: "The branch is 2. The tree is 3."
  difficulty: 2
  format: choice
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "The branch is 2. The tree is 3."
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
  reference_answer: Draw every call → Add the work at one level → Add the levels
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
Add every branch at every level. One branch is a path, not the tree.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What tree shape would make one branch equal the whole cost?

## The recursion tree {#read}
<!-- locator: Full text -->

**An AI draws one branch and calls it the whole cost. What did the other branches do?** Each call splits into smaller calls. A level's cost is the sum of the work at that level. The total is the sum of the levels.

1. Draw every call
2. Add the work at one level
3. Add the levels

**Two calls per level, 3 levels, 1 unit each. Total?** 1 plus 2 plus 4 is 7.

Add every branch at every level. One branch is a path, not the tree.

**What is the total cost?** the sum of the levels

### Compare the outcomes
One branch costs 3. The tree costs 7. Drawing one branch hides the rest.

**Watch for this mistake.** An AI counts one branch. Which step fails?

**Think back.** What tree shape would make one branch equal the whole cost?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
