---
slug: dm-20-dependency-graphs
title: Dependency graphs
objectives:
- When do arrows loop back?
- What does a cycle block?
concepts:
- acyclic-graphs
exercises:
- key: trace
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Draw the must-come-first arrows
  - Look for a loop
  - Refuse a schedule if one exists
  reference_answer: Draw the must-come-first arrows then Look for a loop then Refuse a schedule if one exists
  difficulty: 2
- key: measure
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: numeric
  prompt: "A requires B, B requires A. How many courses can start?"
  answer: 0
  tolerance: 0
  reference_answer: "Each waits on the other, so none can start."
  difficulty: 2
- key: repair
  concept: acyclic-graphs
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Refuse a schedule when arrows loop"
  difficulty: 2
  format: fix
  lines:
  - "Pick a start inside the cycle"
  - "Refuse a schedule when arrows loop"
  - The rule still needs a check
  wrong: 0
  fix: "Refuse a schedule when arrows loop"
  decoys:
  - "Ignore one arrow"
  replies:
  - piece: "Ignore one arrow"
    note: That is the claim that fails.
- key: decision
  concept: acyclic-graphs
  kind: check
  dimension: application
  prompt: "What does a cycle block?"
  reference_answer: "any starting order"
  difficulty: 2
  format: blanks
  text: "The answer is {{any starting order}}."
  decoys:
  - "only the last course"
  replies:
  - piece: "only the last course"
    note: That is the claim that fails.
- key: new-case
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: numeric
  prompt: "Three courses in a loop. How many can be first?"
  answer: 0
  tolerance: 0
  reference_answer: "A loop has no first course."
  difficulty: 2
- key: another-trace
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Draw the must-come-first arrows
  - Look for a loop
  - Refuse a schedule if one exists
  reference_answer: Draw the must-come-first arrows then Look for a loop then Refuse a schedule if one exists
  difficulty: 2
- key: another-measure
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A requires B, B requires A. How many courses can start?"
  answer: 0
  tolerance: 0
  reference_answer: "Each waits on the other, so none can start."
  difficulty: 2
- key: another-repair
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Refuse a schedule when arrows loop"
  difficulty: 2
  lines:
  - "Pick a start inside the cycle"
  - "Refuse a schedule when arrows loop"
  - The rule still needs a check
  wrong: 0
  fix: "Refuse a schedule when arrows loop"
  decoys:
  - "Ignore one arrow"
  replies:
  - piece: "Ignore one arrow"
    note: That is the claim that fails.
- key: another-decision
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What does a cycle block?"
  reference_answer: "any starting order"
  difficulty: 2
  text: "The answer is {{any starting order}}."
  decoys:
  - "only the last course"
  replies:
  - piece: "only the last course"
    note: That is the claim that fails.
- key: another-new-case
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Three courses in a loop. How many can be first?"
  answer: 0
  tolerance: 0
  reference_answer: "A loop has no first course."
  difficulty: 2
- key: first
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Three courses in a loop. How many can be first?"
  answer: 0
  tolerance: 0
  reference_answer: "A loop has no first course."
  difficulty: 2
- key: reason
  concept: acyclic-graphs
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which graph can be scheduled?"
  options:
  - text: "One with no cycle"
    correct: true
  - text: "One with a cycle"
    note: That is the claim that fails.
  reference_answer: "One with no cycle"
  difficulty: 2
- key: elsewhere
  concept: acyclic-graphs
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Three courses in a loop. How many can be first?"
  answer: 0
  tolerance: 0
  reference_answer: "A loop has no first course."
  difficulty: 2
- key: count
  concept: acyclic-graphs
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "A requires B, B requires A. How many courses can start?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: sequence
  concept: acyclic-graphs
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Draw the must-come-first arrows
  - Look for a loop
  - Refuse a schedule if one exists
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Dependency graphs {#prediction}
<!-- locator: Dependency graphs -->
<!-- concept: acyclic-graphs -->
<!-- short -->

An AI cannot place two courses, because each requires the other. What does that cycle block?

### Try it
An AI cannot place two courses, because each requires the other. What does that cycle block?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: acyclic-graphs -->
<!-- short -->

A dependency arrow means this must come first. If the arrows loop, nothing can come first. A schedule needs a graph with no cycle.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: acyclic-graphs -->
<!-- short -->

**An AI picks a start inside a cycle. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A dependency arrow means this must come first. If the arrows loop, nothing can come first. A schedule needs a graph with no cycle.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Dependency graphs {#read}
<!-- locator: Full text -->

**An AI cannot place two courses, because each requires the other. What does that cycle block?** A dependency arrow means this must come first. If the arrows loop, nothing can come first. A schedule needs a graph with no cycle.

An AI picks a start inside a cycle. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
