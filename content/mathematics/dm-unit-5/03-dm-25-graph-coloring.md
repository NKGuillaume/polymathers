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
- key: end-apply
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
- key: end-distinguish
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
- key: end-transfer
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
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: graph-colouring -->
<!-- short -->

An AI seats two people who cannot sit together at the same table. What rule did it break?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: graph-colouring -->
<!-- short -->

Neighbors need different labels. A coloring is an assignment where every line joins two different colors. It ignores everything that was not drawn as a line.

### Follow the steps
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: graph-colouring -->
<!-- short -->

**An AI gives neighbors the same color. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: graph-colouring -->

Neighbors need different labels. A coloring is an assignment where every line joins two different colors. It ignores everything that was not drawn as a line.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: graph-colouring -->

When would this rule fail on a case the lesson did not show?
