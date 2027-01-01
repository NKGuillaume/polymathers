---
slug: hcw-17-linking
title: Linking and loading
objectives:
- What does linking join?
- What does loading do?
concepts:
- hcw-linking
exercises:
- key: trace
  concept: hcw-linking
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Compile the pieces
  - Link them
  - Load the result
  reference_answer: Compile the pieces → Link them → Load the result
  difficulty: 2
- key: measure
  concept: hcw-linking
  kind: check
  dimension: application
  format: numeric
  prompt: "Two compiled pieces. How many does linking produce?"
  answer: 1
  tolerance: 0
  reference_answer: "Linking joins them into one."
  difficulty: 2
- key: repair
  concept: hcw-linking
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Link, then load"
  difficulty: 2
  format: fix
  lines:
  - "Run the pieces separately"
  - "Link, then load"
  - The rule still needs a check
  wrong: 0
  fix: "Link, then load"
  decoys:
  - "Loading joins the pieces"
  replies:
  - piece: "Loading joins the pieces"
    note: "An AI runs the pieces without linking. Which step fails?"
- key: decision
  concept: hcw-linking
  kind: check
  dimension: application
  prompt: "What does loading do?"
  reference_answer: "puts the program in memory"
  difficulty: 2
  format: blanks
  text: "The answer is {{puts the program in memory}}."
  decoys:
  - "joins the pieces"
  replies:
  - piece: "joins the pieces"
    note: "An AI runs the pieces without linking. Which step fails?"
- key: new-case
  concept: hcw-linking
  kind: check
  dimension: application
  format: numeric
  prompt: "Three pieces. After linking, how many programs?"
  answer: 1
  tolerance: 0
  reference_answer: "One program."
  difficulty: 2
- key: another-trace
  concept: hcw-linking
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A game calls a function that was never linked. Which step is missing?"
  reference_answer: "Linking"
  difficulty: 2
  options:
  - text: "Linking"
    correct: true
  - text: "Loading"
    note: "An AI runs the pieces without linking. Which step fails?"
- key: another-measure
  concept: hcw-linking
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two compiled pieces. How many does linking produce?"
  answer: 1
  tolerance: 0
  reference_answer: "Linking joins them into one."
  difficulty: 2
- key: another-repair
  concept: hcw-linking
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Three pieces. After linking, how many programs?"
  answer: 1
  tolerance: 0
  reference_answer: "One program."
  difficulty: 2
- key: another-decision
  concept: hcw-linking
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Three pieces. After linking, how many programs?"
  answer: 1
  tolerance: 0
  reference_answer: "One program."
  difficulty: 2
- key: another-new-case
  concept: hcw-linking
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Three pieces. After linking, how many programs?"
  answer: 1
  tolerance: 0
  reference_answer: "One program."
  difficulty: 2
- key: count
  concept: hcw-linking
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two pieces become how many?"
  reference_answer: "Linking joins them into one."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: hcw-linking
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which step joins the pieces?"
  reference_answer: "Loading places what linking joined."
  difficulty: 2
  format: choice
  options:
  - text: "Linking"
    correct: true
  - text: "Loading"
    note: "Loading places what linking joined."
- key: elsewhere
  concept: hcw-linking
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Three pieces. After linking, how many programs?"
  answer: 1
  tolerance: 0
  reference_answer: "One program."
  difficulty: 2
- key: first
  concept: hcw-linking
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A player is built from three files. What must happen before it can run?"
  reference_answer: "Join, then place."
  difficulty: 2
  format: choice
  options:
  - text: "Link, then load"
    correct: true
  - text: "Load each file alone"
    note: "Join, then place."
- key: sequence
  concept: hcw-linking
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Compile the pieces
  - Link them
  - Load the result
  reference_answer: Compile the pieces → Link them → Load the result
  difficulty: 2
  stage: apply
---

## Linking and loading {#prediction}
<!-- locator: Linking and loading -->
<!-- concept: hcw-linking -->
<!-- short -->

An AI says a program is one file from the start. What joins the pieces, and what puts them in memory?

### Try it
An AI says a program is one file from the start. What joins the pieces, and what puts them in memory?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-linking -->
<!-- short -->

Linking joins compiled pieces into one program. Loading puts that program in memory so it can run.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-linking -->
<!-- short -->

**An AI runs the pieces without linking. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Join, then place. The pieces are separate until the link.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which step fails if a called function has no piece to join?

## Linking and loading {#read}
<!-- locator: Full text -->

**An AI says a program is one file from the start. What joins the pieces, and what puts them in memory?** Linking joins compiled pieces into one program. Loading puts that program in memory so it can run.

1. Compile the pieces
2. Link them
3. Load the result

**Two compiled pieces. How many does linking produce?** Linking joins them into one.

Join, then place. The pieces are separate until the link.

**What does loading do?** puts the program in memory

### Compare the outcomes
Three files, no link. The call has nowhere to go. Linking is the join.

**Watch for this mistake.** An AI runs the pieces without linking. Which step fails?

**Think back.** Which step fails if a called function has no piece to join?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
