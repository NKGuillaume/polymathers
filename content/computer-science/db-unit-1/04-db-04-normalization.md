---
slug: db-04-normalization
title: Normalization
objectives:
- Where is a fact stored twice?
- What disagrees after a change?
concepts:
- db-normal
exercises:
- key: trace
  concept: db-normal
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Find the fact
  - Store it once
  - Point at it
  reference_answer: Find the fact → Store it once → Point at it
  difficulty: 2
- key: measure
  concept: db-normal
  kind: check
  dimension: application
  format: numeric
  prompt: "An email stored in 4 rows. How many places must a change touch?"
  answer: 4
  tolerance: 0
  reference_answer: "All four, or they disagree."
  difficulty: 2
- key: repair
  concept: db-normal
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Store each fact once"
  difficulty: 2
  format: fix
  lines:
  - "Copy the email everywhere"
  - "Store each fact once"
  - The rule still needs a check
  wrong: 0
  fix: "Store each fact once"
  decoys:
  - "A change cannot disagree"
  replies:
  - piece: "A change cannot disagree"
    note: "An AI copies the email everywhere. Which step fails?"
- key: decision
  concept: db-normal
  kind: check
  dimension: application
  prompt: "Where should a fact live?"
  reference_answer: "once"
  difficulty: 2
  format: blanks
  text: "The answer is {{once}}."
  decoys:
  - "in every row"
  replies:
  - piece: "in every row"
    note: "An AI copies the email everywhere. Which step fails?"
- key: new-case
  concept: db-normal
  kind: check
  dimension: application
  format: numeric
  prompt: "Email stored once. How many places must a change touch?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: db-normal
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A learner changes their email and half the app shows the old one. What was copied?"
  reference_answer: "The email"
  difficulty: 2
  options:
  - text: "The email"
    correct: true
  - text: "Nothing"
    note: "An AI copies the email everywhere. Which step fails?"
- key: another-measure
  concept: db-normal
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. An email stored in 4 rows. How many places must a change touch?"
  answer: 4
  tolerance: 0
  reference_answer: "All four, or they disagree."
  difficulty: 2
- key: another-repair
  concept: db-normal
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Email stored once. How many places must a change touch?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-decision
  concept: db-normal
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Email stored once. How many places must a change touch?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-new-case
  concept: db-normal
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Email stored once. How many places must a change touch?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: count
  concept: db-normal
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Places a change must touch if stored in 4 rows?"
  reference_answer: "All four, or they disagree."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: db-normal
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which can disagree with itself?"
  reference_answer: "Two copies can diverge."
  difficulty: 2
  format: choice
  options:
  - text: "A fact stored twice"
    correct: true
  - text: "A fact stored once"
    note: "Two copies can diverge."
- key: elsewhere
  concept: db-normal
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Email stored once. How many places must a change touch?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: first
  concept: db-normal
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Owners live in one table. Pets point at them. Where is the owner's email?"
  reference_answer: "Once."
  difficulty: 2
  format: choice
  options:
  - text: "Once, on the owner"
    correct: true
  - text: "On every pet"
    note: "Once."
- key: sequence
  concept: db-normal
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Find the fact
  - Store it once
  - Point at it
  reference_answer: Find the fact → Store it once → Point at it
  difficulty: 2
  stage: apply
---

## Normalization {#prediction}
<!-- locator: Normalization -->
<!-- concept: db-normal -->
<!-- short -->

An AI says copying an email into every row is fine. What happens when it changes?

### Try it
An AI says copying an email into every row is fine. What happens when it changes?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-normal -->
<!-- short -->

Store each fact once, so a change cannot disagree with itself. A copied email can be half-updated.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-normal -->
<!-- short -->

**An AI copies the email everywhere. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Once. A copy can disagree.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which table should hold the email?

## Normalization {#read}
<!-- locator: Full text -->

**An AI says copying an email into every row is fine. What happens when it changes?** Store each fact once, so a change cannot disagree with itself. A copied email can be half-updated.

1. Find the fact
2. Store it once
3. Point at it

**An email stored in 4 rows. How many places must a change touch?** All four, or they disagree.

Once. A copy can disagree.

**Where should a fact live?** once

### Compare the outcomes
Fine ignored the change. Half the rows kept the old email.

**Watch for this mistake.** An AI copies the email everywhere. Which step fails?

**Think back.** Which table should hold the email?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
