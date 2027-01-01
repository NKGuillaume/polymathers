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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Choose what a dot is
  - Choose what a line is
  - Name what was left out
  reference_answer: Choose what a dot is → Choose what a line is → Name what was left out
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI says the drawing shows everything. Which step fails?"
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
    note: "An AI says the drawing shows everything. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "Tasks become dots. A must-finish-before link becomes a line. What was left out?"
  reference_answer: "Anything that was not a must-finish-before link"
  difficulty: 2
  options:
  - text: "Anything that was not a must-finish-before link"
    correct: true
  - text: "The drawing shows every fact"
    note: "An AI says the drawing shows everything. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. 3 dots, every pair linked. How many lines?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pairs, three lines."
  difficulty: 2
- key: another-decision
  concept: graph-models
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 3 dots, every pair linked. How many lines?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pairs, three lines."
  difficulty: 2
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
- key: count
  concept: graph-models
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "4 people, each pair shares a class. How many lines?"
  reference_answer: "Every pair is a line: 6."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{6}}"
- key: reason
  concept: graph-models
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which question comes first?"
  reference_answer: "The line is a choice."
  difficulty: 2
  format: choice
  options:
  - text: "What becomes a line"
    correct: true
  - text: "Draw every fact"
    note: "The line is a choice."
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
- key: first
  concept: graph-models
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Four kitchens share prep. You draw a line only when they share an oven. What is missing from the drawing?"
  reference_answer: "You chose ovens. Fridges are invisible."
  difficulty: 2
  format: choice
  options:
  - text: "Who shares a fridge"
    correct: true
  - text: "The ovens"
    note: "You chose ovens. Fridges are invisible."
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
  reference_answer: Choose what a dot is → Choose what a line is → Name what was left out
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

A graph keeps the relationship you care about and drops the rest. A dot is a thing, a line is the link you chose.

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
The drawing shows only the chosen link. It does not show everything.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What fact about the people is invisible once you only drew shared classes?

## Graphs {#read}
<!-- locator: Full text -->

**An AI draws every person as a dot and every shared class as a line. What did the drawing leave out?** A graph keeps the relationship you care about and drops the rest. A dot is a thing, a line is the link you chose.

1. Choose what a dot is
2. Choose what a line is
3. Name what was left out

**4 people, each pair shares a class. How many lines?** Every pair is a line: 6.

The drawing shows only the chosen link. It does not show everything.

**What does a line mean?** the link you chose

### Compare the outcomes
Shared class is the line. Friendship, if you did not draw it, is gone.

**Watch for this mistake.** An AI says the drawing shows everything. Which step fails?

**Think back.** What fact about the people is invisible once you only drew shared classes?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
