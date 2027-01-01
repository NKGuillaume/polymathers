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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Add the cost of each line
  - Compare totals
  - Reject a path that contains a longer detour
  reference_answer: Add the cost of each line → Compare totals → Reject a path that contains a longer detour
  difficulty: 2
- key: measure
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  prompt: "Path costs 3 then 4. Other path costs 8. Which total is cheaper?"
  answer: 7
  tolerance: 0
  reference_answer: "3 plus 4 is 7, less than 8."
  difficulty: 2
- key: repair
  concept: shortest-paths
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI counts lines, not cost. Which step fails?"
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
    note: "An AI counts lines, not cost. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "One route has two steps of cost 3. Another has one step of cost 8. Which is cheaper?"
  reference_answer: "The two steps, total 6"
  difficulty: 2
  options:
  - text: "The two steps, total 6"
    correct: true
  - text: "The single step"
    note: "An AI counts lines, not cost. Which step fails?"
- key: another-measure
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Path costs 3 then 4. Other path costs 8. Which total is cheaper?"
  answer: 7
  tolerance: 0
  reference_answer: "3 plus 4 is 7, less than 8."
  difficulty: 2
- key: another-repair
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Costs 2 and 2 versus one line of 5. Cheaper total?"
  answer: 4
  tolerance: 0
  reference_answer: "2 plus 2 is 4."
  difficulty: 2
- key: another-decision
  concept: shortest-paths
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Costs 2 and 2 versus one line of 5. Cheaper total?"
  answer: 4
  tolerance: 0
  reference_answer: "2 plus 2 is 4."
  difficulty: 2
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
- key: count
  concept: shortest-paths
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Path costs 3 then 4 versus 8. Cheaper total?"
  reference_answer: "3 plus 4 is 7, less than 8."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{7}}"
- key: reason
  concept: shortest-paths
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which path wins?"
  reference_answer: "Cost, not count, decides."
  difficulty: 2
  format: choice
  options:
  - text: "The smaller total cost"
    correct: true
  - text: "The fewer lines"
    note: "Cost, not count, decides."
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
- key: first
  concept: shortest-paths
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Route A is 2 then 2. Route B is one hop of 5. Which total wins?"
  reference_answer: "Two cheap hops beat one expensive hop."
  difficulty: 2
  format: choice
  options:
  - text: "4"
    correct: true
  - text: "5"
    note: "Two cheap hops beat one expensive hop."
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
  reference_answer: Add the cost of each line → Compare totals → Reject a path that contains a longer detour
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

The cheapest path is the one with the smallest total cost, not the fewest lines.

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
Add the costs. Counting lines ignores an expensive single step.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What cost on a single line would make two cheap steps win?

## Shortest paths {#read}
<!-- locator: Full text -->

**An AI picks the path with the fewest lines. Each line has a cost. What did it ignore?** The cheapest path is the one with the smallest total cost, not the fewest lines.

1. Add the cost of each line
2. Compare totals
3. Reject a path that contains a longer detour

**Path costs 3 then 4. Other path costs 8. Which total is cheaper?** 3 plus 4 is 7, less than 8.

Add the costs. Counting lines ignores an expensive single step.

**What decides the shortest path?** the total cost

### Compare the outcomes
Fewest lines picked the hop of 8. The two hops of 3 and 4 were cheaper.

**Watch for this mistake.** An AI counts lines, not cost. Which step fails?

**Think back.** What cost on a single line would make two cheap steps win?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
