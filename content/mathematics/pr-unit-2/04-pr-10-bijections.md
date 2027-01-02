---
slug: pr-10-bijections
title: Bijections
objectives:
- When can a function be undone?
- What do you need to undo it?
concepts:
- inverse-functions
exercises:
- key: trace
  concept: inverse-functions
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Check one-to-one
  - Check onto
  - Name the reverse
  reference_answer: Check one-to-one → Check onto → Name the reverse
  difficulty: 2
- key: measure
  concept: inverse-functions
  kind: check
  dimension: application
  format: numeric
  prompt: "Two files share a name. Can you undo it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A shared output has no single reverse."
  difficulty: 2
- key: repair
  concept: inverse-functions
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Undo needs exactly one input per output"
  difficulty: 2
  format: fix
  lines:
  - "A shared output can be undone"
  - "Undo needs exactly one input per output"
  - The rule still needs a check
  wrong: 0
  fix: "Undo needs exactly one input per output"
  decoys:
  - "Onto alone is enough"
  replies:
  - piece: "Onto alone is enough"
    note: "An AI undoes a map that shares an output. Which step fails?"
- key: decision
  concept: inverse-functions
  kind: check
  dimension: application
  prompt: "What lets you undo a function?"
  reference_answer: "one-to-one and onto"
  difficulty: 2
  format: blanks
  text: "The answer is {{one-to-one and onto}}."
  decoys:
  - "onto alone"
  replies:
  - piece: "onto alone"
    note: "An AI undoes a map that shares an output. Which step fails?"
- key: new-case
  concept: inverse-functions
  kind: check
  dimension: application
  format: numeric
  prompt: "Names 1, 2, 3 for three files. Can you undo it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each name comes from one file."
  difficulty: 2
- key: another-trace
  concept: inverse-functions
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Each seat has one guest and every seat is filled. Can you undo the seating?"
  reference_answer: "Yes"
  difficulty: 2
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "An AI undoes a map that shares an output. Which step fails?"
- key: another-measure
  concept: inverse-functions
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two files share a name. Can you undo it? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "A shared output has no single reverse."
  difficulty: 2
- key: another-repair
  concept: inverse-functions
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Names 1, 2, 3 for three files. Can you undo it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each name comes from one file."
  difficulty: 2
- key: another-decision
  concept: inverse-functions
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Names 1, 2, 3 for three files. Can you undo it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each name comes from one file."
  difficulty: 2
- key: another-new-case
  concept: inverse-functions
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Names 1, 2, 3 for three files. Can you undo it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each name comes from one file."
  difficulty: 2
- key: count
  concept: inverse-functions
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two files share a name. Can you undo it? 0 for no."
  reference_answer: "A shared output has no single reverse."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: inverse-functions
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which map can be undone?"
  reference_answer: "A bijection has a reverse."
  difficulty: 2
  format: choice
  options:
  - text: "One-to-one and onto"
    correct: true
  - text: "Two inputs, one output"
    note: "A bijection has a reverse."
- key: elsewhere
  concept: inverse-functions
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Names 1, 2, 3 for three files. Can you undo it? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each name comes from one file."
  difficulty: 2
- key: first
  concept: inverse-functions
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Every locker has one key and every key opens one locker. Can you undo it? 1 for yes."
  reference_answer: "Exactly one each way."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "Exactly one each way."
- key: sequence
  concept: inverse-functions
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Check one-to-one
  - Check onto
  - Name the reverse
  reference_answer: Check one-to-one → Check onto → Name the reverse
  difficulty: 2
  stage: apply
---

## Bijections {#prediction}
<!-- locator: Bijections -->
<!-- concept: inverse-functions -->
<!-- short -->

An AI says the short-name map can be undone. Two files share a name. Can it?

### Try it
An AI says the short-name map can be undone. Two files share a name. Can it?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: inverse-functions -->
<!-- short -->

A bijection is one-to-one and onto, so each output comes from exactly one input. That is what lets you undo it.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: inverse-functions -->
<!-- short -->

**An AI undoes a map that shares an output. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Undo needs exactly one input per output. A shared output has no single reverse.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you add so the map can be undone?

## Bijections {#read}
<!-- locator: Full text -->

**An AI says the short-name map can be undone. Two files share a name. Can it?** A bijection is one-to-one and onto, so each output comes from exactly one input. That is what lets you undo it.

1. Check one-to-one
2. Check onto
3. Name the reverse

**Two files share a name. Can you undo it? Answer 0 for no.** A shared output has no single reverse.

Undo needs exactly one input per output. A shared output has no single reverse.

**What lets you undo a function?** one-to-one and onto

### Compare the outcomes
Two files, one name. You cannot say which file the name came from. That is why it cannot be undone.

**Watch for this mistake.** An AI undoes a map that shares an output. Which step fails?

**Think back.** What would you add so the map can be undone?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
