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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Draw the must-come-first arrows
  - Look for a loop
  - Refuse a schedule if one exists
  reference_answer: Draw the must-come-first arrows → Look for a loop → Refuse a schedule if one exists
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI picks a start inside a cycle. Which step fails?"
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
    note: "An AI picks a start inside a cycle. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Chopping requires washing, and washing requires chopping. What is blocked?"
  reference_answer: "Any starting order"
  difficulty: 2
  options:
  - text: "Any starting order"
    correct: true
  - text: "Only the last task"
    note: "An AI picks a start inside a cycle. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Three courses in a loop. How many can be first?"
  answer: 0
  tolerance: 0
  reference_answer: "A loop has no first course."
  difficulty: 2
- key: another-decision
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Three courses in a loop. How many can be first?"
  answer: 0
  tolerance: 0
  reference_answer: "A loop has no first course."
  difficulty: 2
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
- key: count
  concept: acyclic-graphs
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "A requires B and B requires A. How many can start?"
  reference_answer: "Each waits on the other, so none can start."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: acyclic-graphs
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which graph can be scheduled?"
  reference_answer: "A schedule needs a first task."
  difficulty: 2
  format: choice
  options:
  - text: "One with no cycle"
    correct: true
  - text: "One with a cycle"
    note: "A schedule needs a first task."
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
- key: first
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Task A waits on B, B waits on C, C waits on A. How many tasks can be first?"
  reference_answer: "A loop has no first task."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "1"
    note: "A loop has no first task."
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
  reference_answer: Draw the must-come-first arrows → Look for a loop → Refuse a schedule if one exists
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

A dependency arrow means this must come first. If the arrows loop, nothing can come first.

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
A cycle has no first course. Picking a start inside it does not break the loop.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What single arrow, removed, would let a schedule exist?

## Dependency graphs {#read}
<!-- locator: Full text -->

**An AI cannot place two courses, because each requires the other. What does that cycle block?** A dependency arrow means this must come first. If the arrows loop, nothing can come first.

1. Draw the must-come-first arrows
2. Look for a loop
3. Refuse a schedule if one exists

**A requires B, B requires A. How many courses can start?** Each waits on the other, so none can start.

A cycle has no first course. Picking a start inside it does not break the loop.

**What does a cycle block?** any starting order

### Compare the outcomes
Each course waits on the other. No amount of picking a start breaks that.

**Watch for this mistake.** An AI picks a start inside a cycle. Which step fails?

**Think back.** What single arrow, removed, would let a schedule exist?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
