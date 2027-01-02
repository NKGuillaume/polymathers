---
slug: pr-14-proof-by-cases
title: Proof by cases
objectives:
- Which case is missing?
- Do the cases cover everything?
concepts:
- proof-by-cases
exercises:
- key: trace
  concept: proof-by-cases
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the cases
  - Check they cover everything
  - Prove each
  reference_answer: List the cases → Check they cover everything → Prove each
  difficulty: 2
- key: measure
  concept: proof-by-cases
  kind: check
  dimension: application
  format: numeric
  prompt: "Cases are positive and negative. Is zero covered? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Zero is neither."
  difficulty: 2
- key: repair
  concept: proof-by-cases
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Zero is a missing case"
  difficulty: 2
  format: fix
  lines:
  - "Positive and negative cover zero"
  - "Zero is a missing case"
  - The rule still needs a check
  wrong: 0
  fix: "Zero is a missing case"
  decoys:
  - "One case is enough"
  replies:
  - piece: "One case is enough"
    note: "An AI skips zero. Which step fails?"
- key: decision
  concept: proof-by-cases
  kind: check
  dimension: application
  prompt: "What must cases do?"
  reference_answer: "cover every possibility"
  difficulty: 2
  format: blanks
  text: "The answer is {{cover every possibility}}."
  decoys:
  - "cover the common ones"
  replies:
  - piece: "cover the common ones"
    note: "An AI skips zero. Which step fails?"
- key: new-case
  concept: proof-by-cases
  kind: check
  dimension: application
  format: numeric
  prompt: "Cases even and odd. Is every integer covered? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Every integer is even or odd."
  difficulty: 2
- key: another-trace
  concept: proof-by-cases
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A form handles positive and negative and crashes on zero. Which case is missing?"
  reference_answer: "Zero"
  difficulty: 2
  options:
  - text: "Zero"
    correct: true
  - text: "The positives"
    note: "An AI skips zero. Which step fails?"
- key: another-measure
  concept: proof-by-cases
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Cases are positive and negative. Is zero covered? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Zero is neither."
  difficulty: 2
- key: another-repair
  concept: proof-by-cases
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Cases even and odd. Is every integer covered? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Every integer is even or odd."
  difficulty: 2
- key: another-decision
  concept: proof-by-cases
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Cases even and odd. Is every integer covered? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Every integer is even or odd."
  difficulty: 2
- key: another-new-case
  concept: proof-by-cases
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Cases even and odd. Is every integer covered? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Every integer is even or odd."
  difficulty: 2
- key: count
  concept: proof-by-cases
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Is zero covered by positive and negative? 0 for no."
  reference_answer: "Zero is neither."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: proof-by-cases
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which split covers every integer?"
  reference_answer: "Zero is the hole."
  difficulty: 2
  format: choice
  options:
  - text: "Even and odd"
    correct: true
  - text: "Positive and negative"
    note: "Zero is the hole."
- key: elsewhere
  concept: proof-by-cases
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Cases even and odd. Is every integer covered? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Every integer is even or odd."
  difficulty: 2
- key: first
  concept: proof-by-cases
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A rule handles winners and losers and crashes on a draw. Which case is missing?"
  reference_answer: "A draw is neither."
  difficulty: 2
  format: choice
  options:
  - text: "The draw"
    correct: true
  - text: "The winners"
    note: "A draw is neither."
- key: sequence
  concept: proof-by-cases
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the cases
  - Check they cover everything
  - Prove each
  reference_answer: List the cases → Check they cover everything → Prove each
  difficulty: 2
  stage: apply
---

## Proof by cases {#prediction}
<!-- locator: Proof by cases -->
<!-- concept: proof-by-cases -->
<!-- short -->

An AI handles positive and negative numbers and crashes on zero. Which case was missing?

### Try it
An AI handles positive and negative numbers and crashes on zero. Which case was missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: proof-by-cases -->
<!-- short -->

A proof by cases splits the claim into cases that cover every possibility. A missing case is a hole.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: proof-by-cases -->
<!-- short -->

**An AI skips zero. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The cases must cover everything. Positive and negative leave out zero.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What case would you add so the split covers every number?

## Proof by cases {#read}
<!-- locator: Full text -->

**An AI handles positive and negative numbers and crashes on zero. Which case was missing?** A proof by cases splits the claim into cases that cover every possibility. A missing case is a hole.

1. List the cases
2. Check they cover everything
3. Prove each

**Cases are positive and negative. Is zero covered? Answer 0 for no.** Zero is neither.

The cases must cover everything. Positive and negative leave out zero.

**What must cases do?** cover every possibility

### Compare the outcomes
Positive and negative look complete. Zero is the case that was never written.

**Watch for this mistake.** An AI skips zero. Which step fails?

**Think back.** What case would you add so the split covers every number?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
