---
slug: dm-19-graphs
title: Graphs
objectives:
- What becomes a dot, what becomes a line, and what gets left out?
- How do you check the drawing against the problem?
concepts:
- graph-models
exercises:
- key: trace
  concept: graph-models
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Choose what a dot is
  - Choose what a line is
  - Name what was left out
  reference_answer: Choose what a dot is then Choose what a line is then Name what was left out
  difficulty: 2
- key: measure
  concept: graph-models
  kind: check
  dimension: application
  format: numeric
  prompt: "4 people, each pair shares a class. How many lines?"
  answer: 6
  tolerance: 0
  reference_answer: "Every pair is a line: 6."
  difficulty: 2
- key: repair
  concept: graph-models
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "The drawing shows only the chosen link"
  difficulty: 2
  format: fix
  lines:
  - "The drawing shows everything"
  - "The drawing shows only the chosen link"
  - The rule still needs a check
  wrong: 0
  fix: "The drawing shows only the chosen link"
  decoys:
  - "A line can mean two things at once"
  replies:
  - piece: "A line can mean two things at once"
    note: That is the claim that fails.
- key: decision
  concept: graph-models
  kind: check
  dimension: application
  prompt: "What does a line mean?"
  reference_answer: "the link you chose"
  difficulty: 2
  format: blanks
  text: "The answer is {{the link you chose}}."
  decoys:
  - "everything about the dots"
  replies:
  - piece: "everything about the dots"
    note: That is the claim that fails.
- key: new-case
  concept: graph-models
  kind: check
  dimension: application
  format: numeric
  prompt: "3 dots, every pair linked. How many lines?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pairs, three lines."
  difficulty: 2
- key: another-trace
  concept: graph-models
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Choose what a dot is
  - Choose what a line is
  - Name what was left out
  reference_answer: Choose what a dot is then Choose what a line is then Name what was left out
  difficulty: 2
- key: another-measure
  concept: graph-models
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 4 people, each pair shares a class. How many lines?"
  answer: 6
  tolerance: 0
  reference_answer: "Every pair is a line: 6."
  difficulty: 2
- key: another-repair
  concept: graph-models
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "The drawing shows only the chosen link"
  difficulty: 2
  lines:
  - "The drawing shows everything"
  - "The drawing shows only the chosen link"
  - The rule still needs a check
  wrong: 0
  fix: "The drawing shows only the chosen link"
  decoys:
  - "A line can mean two things at once"
  replies:
  - piece: "A line can mean two things at once"
    note: That is the claim that fails.
- key: another-decision
  concept: graph-models
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What does a line mean?"
  reference_answer: "the link you chose"
  difficulty: 2
  text: "The answer is {{the link you chose}}."
  decoys:
  - "everything about the dots"
  replies:
  - piece: "everything about the dots"
    note: That is the claim that fails.
- key: another-new-case
  concept: graph-models
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "3 dots, every pair linked. How many lines?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pairs, three lines."
  difficulty: 2
- key: first
  concept: graph-models
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. 3 dots, every pair linked. How many lines?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pairs, three lines."
  difficulty: 2
- key: reason
  concept: graph-models
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which question comes first?"
  options:
  - text: "What becomes a line"
    correct: true
  - text: "Draw every fact"
    note: That is the claim that fails.
  reference_answer: "What becomes a line"
  difficulty: 2
- key: elsewhere
  concept: graph-models
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 3 dots, every pair linked. How many lines?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pairs, three lines."
  difficulty: 2
- key: count
  concept: graph-models
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "4 people, each pair shares a class. How many lines?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{6}}"
- key: sequence
  concept: graph-models
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Choose what a dot is
  - Choose what a line is
  - Name what was left out
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Graphs {#prediction}
<!-- locator: Graphs -->
<!-- concept: graph-models -->
<!-- short -->

An AI draws every person as a dot and every shared class as a line. What did the drawing leave out?

### Try it
An AI draws every person as a dot and every shared class as a line. What did the drawing leave out?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: graph-models -->
<!-- short -->

A graph keeps the relationship you care about and drops the rest. A dot is a thing, a line is the link you chose. Anything you did not choose is invisible.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: graph-models -->
<!-- short -->

**An AI says the drawing shows everything. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A graph keeps the relationship you care about and drops the rest. A dot is a thing, a line is the link you chose. Anything you did not choose is invisible.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Graphs {#read}
<!-- locator: Full text -->

**An AI draws every person as a dot and every shared class as a line. What did the drawing leave out?** A graph keeps the relationship you care about and drops the rest. A dot is a thing, a line is the link you chose. Anything you did not choose is invisible.

An AI says the drawing shows everything. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
