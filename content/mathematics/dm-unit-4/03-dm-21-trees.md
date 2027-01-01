---
slug: dm-21-trees
title: Trees
objectives:
- What makes a graph a tree?
- How many lines does a tree on n dots have?
concepts:
- tree-graphs
exercises:
- key: trace
  concept: tree-graphs
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Check it is connected
  - Check it has no cycle
  - Count the lines
  reference_answer: Check it is connected then Check it has no cycle then Count the lines
  difficulty: 2
- key: measure
  concept: tree-graphs
  kind: check
  dimension: application
  format: numeric
  prompt: "A tree on 6 dots has how many lines?"
  answer: 5
  tolerance: 0
  reference_answer: "n minus 1 is 5."
  difficulty: 2
- key: repair
  concept: tree-graphs
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "n dots need n minus 1 lines"
  difficulty: 2
  format: fix
  lines:
  - "Add a line and keep calling it a tree"
  - "n dots need n minus 1 lines"
  - The rule still needs a check
  wrong: 0
  fix: "n dots need n minus 1 lines"
  decoys:
  - "A tree can have a cycle"
  replies:
  - piece: "A tree can have a cycle"
    note: That is the claim that fails.
- key: decision
  concept: tree-graphs
  kind: check
  dimension: application
  prompt: "How many lines in a tree on n dots?"
  reference_answer: "n minus 1"
  difficulty: 2
  format: blanks
  text: "The answer is {{n minus 1}}."
  decoys:
  - "n"
  replies:
  - piece: "n"
    note: That is the claim that fails.
- key: new-case
  concept: tree-graphs
  kind: check
  dimension: application
  format: numeric
  prompt: "Tree on 4 dots. Lines?"
  answer: 3
  tolerance: 0
  reference_answer: "4 minus 1 is 3."
  difficulty: 2
- key: another-trace
  concept: tree-graphs
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Check it is connected
  - Check it has no cycle
  - Count the lines
  reference_answer: Check it is connected then Check it has no cycle then Count the lines
  difficulty: 2
- key: another-measure
  concept: tree-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A tree on 6 dots has how many lines?"
  answer: 5
  tolerance: 0
  reference_answer: "n minus 1 is 5."
  difficulty: 2
- key: another-repair
  concept: tree-graphs
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "n dots need n minus 1 lines"
  difficulty: 2
  lines:
  - "Add a line and keep calling it a tree"
  - "n dots need n minus 1 lines"
  - The rule still needs a check
  wrong: 0
  fix: "n dots need n minus 1 lines"
  decoys:
  - "A tree can have a cycle"
  replies:
  - piece: "A tree can have a cycle"
    note: That is the claim that fails.
- key: another-decision
  concept: tree-graphs
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "How many lines in a tree on n dots?"
  reference_answer: "n minus 1"
  difficulty: 2
  text: "The answer is {{n minus 1}}."
  decoys:
  - "n"
  replies:
  - piece: "n"
    note: That is the claim that fails.
- key: another-new-case
  concept: tree-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Tree on 4 dots. Lines?"
  answer: 3
  tolerance: 0
  reference_answer: "4 minus 1 is 3."
  difficulty: 2
- key: first
  concept: tree-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Tree on 4 dots. Lines?"
  answer: 3
  tolerance: 0
  reference_answer: "4 minus 1 is 3."
  difficulty: 2
- key: reason
  concept: tree-graphs
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which graph is a tree?"
  options:
  - text: "Connected with n minus 1 lines"
    correct: true
  - text: "Connected with a cycle"
    note: That is the claim that fails.
  reference_answer: "Connected with n minus 1 lines"
  difficulty: 2
- key: elsewhere
  concept: tree-graphs
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Tree on 4 dots. Lines?"
  answer: 3
  tolerance: 0
  reference_answer: "4 minus 1 is 3."
  difficulty: 2
- key: count
  concept: tree-graphs
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "A tree on 6 dots has how many lines?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{5}}"
- key: sequence
  concept: tree-graphs
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Check it is connected
  - Check it has no cycle
  - Count the lines
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Trees {#prediction}
<!-- locator: Trees -->
<!-- concept: tree-graphs -->
<!-- short -->

An AI connects 5 folders with 5 links and calls it a tree. What is missing or extra?

### Try it
An AI connects 5 folders with 5 links and calls it a tree. What is missing or extra?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: tree-graphs -->
<!-- short -->

A tree is connected and has no cycle. On n dots it has exactly n minus 1 lines. One more line makes a cycle. One fewer splits it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: tree-graphs -->
<!-- short -->

**An AI adds a line and says it is still a tree. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A tree is connected and has no cycle. On n dots it has exactly n minus 1 lines. One more line makes a cycle. One fewer splits it.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Trees {#read}
<!-- locator: Full text -->

**An AI connects 5 folders with 5 links and calls it a tree. What is missing or extra?** A tree is connected and has no cycle. On n dots it has exactly n minus 1 lines. One more line makes a cycle. One fewer splits it.

An AI adds a line and says it is still a tree. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
