---
slug: dm-22-shortest-paths
title: Shortest paths
objectives:
- What makes a path the cheapest?
- Why can a shorter path not contain a longer one?
concepts:
- shortest-paths
exercises:
- key: trace
  concept: shortest-paths
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Add the cost of each line
  - Compare totals
  - Reject a path that contains a longer detour
  reference_answer: Add the cost of each line then Compare totals then Reject a path that contains a longer detour
  difficulty: 2
- key: measure
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  prompt: "Path costs 3 then 4. Other path costs 8. Which is cheaper?"
  answer: 7
  tolerance: 0
  reference_answer: "3 plus 4 is 7, less than 8."
  difficulty: 2
- key: repair
  concept: shortest-paths
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Add the costs"
  difficulty: 2
  format: fix
  lines:
  - "Count the lines"
  - "Add the costs"
  - The rule still needs a check
  wrong: 0
  fix: "Add the costs"
  decoys:
  - "Pick the longest"
  replies:
  - piece: "Pick the longest"
    note: That is the claim that fails.
- key: decision
  concept: shortest-paths
  kind: check
  dimension: application
  prompt: "What decides the shortest path?"
  reference_answer: "the total cost"
  difficulty: 2
  format: blanks
  text: "The answer is {{the total cost}}."
  decoys:
  - "the number of lines"
  replies:
  - piece: "the number of lines"
    note: That is the claim that fails.
- key: new-case
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  prompt: "Costs 2 and 2 versus one line of 5. Cheaper total?"
  answer: 4
  tolerance: 0
  reference_answer: "2 plus 2 is 4."
  difficulty: 2
- key: another-trace
  concept: shortest-paths
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Add the cost of each line
  - Compare totals
  - Reject a path that contains a longer detour
  reference_answer: Add the cost of each line then Compare totals then Reject a path that contains a longer detour
  difficulty: 2
- key: another-measure
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Path costs 3 then 4. Other path costs 8. Which is cheaper?"
  answer: 7
  tolerance: 0
  reference_answer: "3 plus 4 is 7, less than 8."
  difficulty: 2
- key: another-repair
  concept: shortest-paths
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Add the costs"
  difficulty: 2
  lines:
  - "Count the lines"
  - "Add the costs"
  - The rule still needs a check
  wrong: 0
  fix: "Add the costs"
  decoys:
  - "Pick the longest"
  replies:
  - piece: "Pick the longest"
    note: That is the claim that fails.
- key: another-decision
  concept: shortest-paths
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What decides the shortest path?"
  reference_answer: "the total cost"
  difficulty: 2
  text: "The answer is {{the total cost}}."
  decoys:
  - "the number of lines"
  replies:
  - piece: "the number of lines"
    note: That is the claim that fails.
- key: another-new-case
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Costs 2 and 2 versus one line of 5. Cheaper total?"
  answer: 4
  tolerance: 0
  reference_answer: "2 plus 2 is 4."
  difficulty: 2
- key: first
  concept: shortest-paths
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Costs 2 and 2 versus one line of 5. Cheaper total?"
  answer: 4
  tolerance: 0
  reference_answer: "2 plus 2 is 4."
  difficulty: 2
- key: reason
  concept: shortest-paths
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which path wins?"
  options:
  - text: "The smaller total cost"
    correct: true
  - text: "The fewer lines"
    note: That is the claim that fails.
  reference_answer: "The smaller total cost"
  difficulty: 2
- key: elsewhere
  concept: shortest-paths
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Costs 2 and 2 versus one line of 5. Cheaper total?"
  answer: 4
  tolerance: 0
  reference_answer: "2 plus 2 is 4."
  difficulty: 2
- key: count
  concept: shortest-paths
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Path costs 3 then 4. Other path costs 8. Which is cheaper?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{7}}"
- key: sequence
  concept: shortest-paths
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Add the cost of each line
  - Compare totals
  - Reject a path that contains a longer detour
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Shortest paths {#prediction}
<!-- locator: Shortest paths -->
<!-- concept: shortest-paths -->
<!-- short -->

An AI picks the path with the fewest lines. Each line has a cost. What did it ignore?

### Try it
An AI picks the path with the fewest lines. Each line has a cost. What did it ignore?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: shortest-paths -->
<!-- short -->

The cheapest path is the one with the smallest total cost, not the fewest lines. A claimed shortest path cannot contain a detour that is itself longer than another route.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: shortest-paths -->
<!-- short -->

**An AI counts lines, not cost. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The cheapest path is the one with the smallest total cost, not the fewest lines. A claimed shortest path cannot contain a detour that is itself longer than another route.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Shortest paths {#read}
<!-- locator: Full text -->

**An AI picks the path with the fewest lines. Each line has a cost. What did it ignore?** The cheapest path is the one with the smallest total cost, not the fewest lines. A claimed shortest path cannot contain a detour that is itself longer than another route.

An AI counts lines, not cost. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
