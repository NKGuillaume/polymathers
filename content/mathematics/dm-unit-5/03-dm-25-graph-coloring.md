---
slug: dm-25-graph-coloring
title: Graph coloring
objectives:
- When do two neighbors need different labels?
- What does a coloring ignore?
concepts:
- graph-colouring
exercises:
- key: trace
  concept: graph-colouring
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Draw who cannot share a label
  - Assign labels
  - Check every line joins two colors
  reference_answer: Draw who cannot share a label then Assign labels then Check every line joins two colors
  difficulty: 2
- key: measure
  concept: graph-colouring
  kind: check
  dimension: application
  format: numeric
  prompt: "A triangle needs how many colors?"
  answer: 3
  tolerance: 0
  reference_answer: "Each pair is linked, so three colors."
  difficulty: 2
- key: repair
  concept: graph-colouring
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Neighbors need different colors"
  difficulty: 2
  format: fix
  lines:
  - "Give neighbors the same color"
  - "Neighbors need different colors"
  - The rule still needs a check
  wrong: 0
  fix: "Neighbors need different colors"
  decoys:
  - "One color always works"
  replies:
  - piece: "One color always works"
    note: That is the claim that fails.
- key: decision
  concept: graph-colouring
  kind: check
  dimension: application
  prompt: "What must differ?"
  reference_answer: "the labels of neighbors"
  difficulty: 2
  format: blanks
  text: "The answer is {{the labels of neighbors}}."
  decoys:
  - "the labels of everyone"
  replies:
  - piece: "the labels of everyone"
    note: That is the claim that fails.
- key: new-case
  concept: graph-colouring
  kind: check
  dimension: application
  format: numeric
  prompt: "Two dots linked. Minimum colors?"
  answer: 2
  tolerance: 0
  reference_answer: "One line needs two colors."
  difficulty: 2
- key: another-trace
  concept: graph-colouring
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Draw who cannot share a label
  - Assign labels
  - Check every line joins two colors
  reference_answer: Draw who cannot share a label then Assign labels then Check every line joins two colors
  difficulty: 2
- key: another-measure
  concept: graph-colouring
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A triangle needs how many colors?"
  answer: 3
  tolerance: 0
  reference_answer: "Each pair is linked, so three colors."
  difficulty: 2
- key: another-repair
  concept: graph-colouring
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Neighbors need different colors"
  difficulty: 2
  lines:
  - "Give neighbors the same color"
  - "Neighbors need different colors"
  - The rule still needs a check
  wrong: 0
  fix: "Neighbors need different colors"
  decoys:
  - "One color always works"
  replies:
  - piece: "One color always works"
    note: That is the claim that fails.
- key: another-decision
  concept: graph-colouring
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What must differ?"
  reference_answer: "the labels of neighbors"
  difficulty: 2
  text: "The answer is {{the labels of neighbors}}."
  decoys:
  - "the labels of everyone"
  replies:
  - piece: "the labels of everyone"
    note: That is the claim that fails.
- key: another-new-case
  concept: graph-colouring
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two dots linked. Minimum colors?"
  answer: 2
  tolerance: 0
  reference_answer: "One line needs two colors."
  difficulty: 2
- key: first
  concept: graph-colouring
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Two dots linked. Minimum colors?"
  answer: 2
  tolerance: 0
  reference_answer: "One line needs two colors."
  difficulty: 2
- key: reason
  concept: graph-colouring
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which assignment is a coloring?"
  options:
  - text: "Neighbors differ"
    correct: true
  - text: "Neighbors match"
    note: That is the claim that fails.
  reference_answer: "Neighbors differ"
  difficulty: 2
- key: elsewhere
  concept: graph-colouring
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two dots linked. Minimum colors?"
  answer: 2
  tolerance: 0
  reference_answer: "One line needs two colors."
  difficulty: 2
- key: count
  concept: graph-colouring
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "A triangle needs how many colors?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: sequence
  concept: graph-colouring
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Draw who cannot share a label
  - Assign labels
  - Check every line joins two colors
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Graph coloring {#prediction}
<!-- locator: Graph coloring -->
<!-- concept: graph-colouring -->
<!-- short -->

An AI seats two people who cannot sit together at the same table. What rule did it break?

### Try it
An AI seats two people who cannot sit together at the same table. What rule did it break?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: graph-colouring -->
<!-- short -->

Neighbors need different labels. A coloring is an assignment where every line joins two different colors. It ignores everything that was not drawn as a line.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: graph-colouring -->
<!-- short -->

**An AI gives neighbors the same color. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Neighbors need different labels. A coloring is an assignment where every line joins two different colors. It ignores everything that was not drawn as a line.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Graph coloring {#read}
<!-- locator: Full text -->

**An AI seats two people who cannot sit together at the same table. What rule did it break?** Neighbors need different labels. A coloring is an assignment where every line joins two different colors. It ignores everything that was not drawn as a line.

An AI gives neighbors the same color. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
