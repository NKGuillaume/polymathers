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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Check it is connected
  - Check it has no cycle
  - Count the lines
  reference_answer: Check it is connected → Check it has no cycle → Count the lines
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI adds a line and says it is still a tree. Which step fails?"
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
    note: "An AI adds a line and says it is still a tree. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Six prep tasks, connected, no loop. How many must-finish links?"
  reference_answer: "Five"
  difficulty: 2
  options:
  - text: "Five"
    correct: true
  - text: "Six"
    note: "An AI adds a line and says it is still a tree. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Tree on 4 dots. Lines?"
  answer: 3
  tolerance: 0
  reference_answer: "4 minus 1 is 3."
  difficulty: 2
- key: another-decision
  concept: tree-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Tree on 4 dots. Lines?"
  answer: 3
  tolerance: 0
  reference_answer: "4 minus 1 is 3."
  difficulty: 2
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
- key: count
  concept: tree-graphs
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "A tree on 6 dots has how many lines?"
  reference_answer: "n minus 1 is 5."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{5}}"
- key: reason
  concept: tree-graphs
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which graph is a tree?"
  reference_answer: "A tree has no loop."
  difficulty: 2
  format: choice
  options:
  - text: "Connected with n minus 1 lines"
    correct: true
  - text: "Connected with a cycle"
    note: "A tree has no loop."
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
- key: first
  concept: tree-graphs
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Five folders, all reachable, no loop. How many links?"
  reference_answer: "n minus 1."
  difficulty: 2
  format: choice
  options:
  - text: "4"
    correct: true
  - text: "5"
    note: "n minus 1."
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
  reference_answer: Check it is connected → Check it has no cycle → Count the lines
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

A tree is connected and has no cycle. On n dots it has exactly n minus 1 lines.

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
n dots need n minus 1 lines. One more line makes a cycle.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What does one fewer line do to a tree?

## Trees {#read}
<!-- locator: Full text -->

**An AI connects 5 folders with 5 links and calls it a tree. What is missing or extra?** A tree is connected and has no cycle. On n dots it has exactly n minus 1 lines.

1. Check it is connected
2. Check it has no cycle
3. Count the lines

**A tree on 6 dots has how many lines?** n minus 1 is 5.

n dots need n minus 1 lines. One more line makes a cycle.

**How many lines in a tree on n dots?** n minus 1

### Compare the outcomes
5 folders and 5 links means a loop. A tree on 5 has 4.

**Watch for this mistake.** An AI adds a line and says it is still a tree. Which step fails?

**Think back.** What does one fewer line do to a tree?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
