---
slug: pr-09-one-to-one-and-onto
title: One-to-one and onto
objectives:
- When do different inputs share an output?
- When is an output missed?
concepts:
- one-to-one-and-onto
exercises:
- key: trace
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Check outputs of different inputs
  - Check every output is hit
  - Name which property fails
  reference_answer: Check outputs of different inputs → Check every output is hit → Name which property fails
  difficulty: 2
- key: measure
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: numeric
  prompt: "Two files share a name. Is it one-to-one? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Different inputs, same output."
  difficulty: 2
- key: repair
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Different inputs need different outputs"
  difficulty: 2
  format: fix
  lines:
  - "A shared output is fine"
  - "Different inputs need different outputs"
  - The rule still needs a check
  wrong: 0
  fix: "Different inputs need different outputs"
  decoys:
  - "Onto allows missed outputs"
  replies:
  - piece: "Onto allows missed outputs"
    note: "An AI says a shared output is fine. Which step fails?"
- key: decision
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  prompt: "What does onto need?"
  reference_answer: "every output hit"
  difficulty: 2
  format: blanks
  text: "The answer is {{every output hit}}."
  decoys:
  - "every input used"
  replies:
  - piece: "every input used"
    note: "An AI says a shared output is fine. Which step fails?"
- key: new-case
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: numeric
  prompt: "Names 1, 2, 3 for three files, all different. One-to-one? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Different inputs, different outputs."
  difficulty: 2
- key: another-trace
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Two uploads get the same short name. Which property fails?"
  reference_answer: "One-to-one"
  difficulty: 2
  options:
  - text: "One-to-one"
    correct: true
  - text: "Onto"
    note: "An AI says a shared output is fine. Which step fails?"
- key: another-measure
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two files share a name. Is it one-to-one? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Different inputs, same output."
  difficulty: 2
- key: another-repair
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Names 1, 2, 3 for three files, all different. One-to-one? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Different inputs, different outputs."
  difficulty: 2
- key: another-decision
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Names 1, 2, 3 for three files, all different. One-to-one? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Different inputs, different outputs."
  difficulty: 2
- key: another-new-case
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Names 1, 2, 3 for three files, all different. One-to-one? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Different inputs, different outputs."
  difficulty: 2
- key: count
  concept: one-to-one-and-onto
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two files share a name. One-to-one? 0 for no."
  reference_answer: "Different inputs, same output."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: one-to-one-and-onto
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which naming is one-to-one?"
  reference_answer: "One-to-one forbids a shared output."
  difficulty: 2
  format: choice
  options:
  - text: "Different files, different names"
    correct: true
  - text: "Two files, one name"
    note: "One-to-one forbids a shared output."
- key: elsewhere
  concept: one-to-one-and-onto
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Names 1, 2, 3 for three files, all different. One-to-one? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Different inputs, different outputs."
  difficulty: 2
- key: first
  concept: one-to-one-and-onto
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Seats 1 to 10, and guest 11 has no seat. Which property fails?"
  reference_answer: "A missed output breaks onto."
  difficulty: 2
  format: choice
  options:
  - text: "Onto"
    correct: true
  - text: "One-to-one"
    note: "A missed output breaks onto."
- key: sequence
  concept: one-to-one-and-onto
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Check outputs of different inputs
  - Check every output is hit
  - Name which property fails
  reference_answer: Check outputs of different inputs → Check every output is hit → Name which property fails
  difficulty: 2
  stage: apply
---

## One-to-one and onto {#prediction}
<!-- locator: One-to-one and onto -->
<!-- concept: one-to-one-and-onto -->
<!-- short -->

An AI gives two files the same short name. Is the naming one-to-one?

### Try it
An AI gives two files the same short name. Is the naming one-to-one?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: one-to-one-and-onto -->
<!-- short -->

One-to-one means different inputs give different outputs. Onto means every output is hit.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: one-to-one-and-onto -->
<!-- short -->

**An AI says a shared output is fine. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A shared output breaks one-to-one. A missed output breaks onto.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would make the naming one-to-one?

## One-to-one and onto {#read}
<!-- locator: Full text -->

**An AI gives two files the same short name. Is the naming one-to-one?** One-to-one means different inputs give different outputs. Onto means every output is hit.

1. Check outputs of different inputs
2. Check every output is hit
3. Name which property fails

**Two files share a name. Is it one-to-one? Answer 0 for no.** Different inputs, same output.

A shared output breaks one-to-one. A missed output breaks onto.

**What does onto need?** every output hit

### Compare the outcomes
Two files, one name. The naming is a function, but it is not one-to-one.

**Watch for this mistake.** An AI says a shared output is fine. Which step fails?

**Think back.** What would make the naming one-to-one?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
