---
slug: db-03-constraints
title: Constraints
objectives:
- What does a constraint refuse?
- What happens to a bad write?
concepts:
- db-constraints
exercises:
- key: trace
  concept: db-constraints
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the rule
  - Put it on the table
  - Reject a write that breaks it
  reference_answer: Name the rule → Put it on the table → Reject a write that breaks it
  difficulty: 2
- key: measure
  concept: db-constraints
  kind: check
  dimension: application
  format: numeric
  prompt: "A pet points at an owner that does not exist. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The constraint rejects it."
  difficulty: 2
- key: repair
  concept: db-constraints
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The database refuses to break it"
  difficulty: 2
  format: fix
  lines:
  - "The app checks the rule"
  - "The database refuses to break it"
  - The rule still needs a check
  wrong: 0
  fix: "The database refuses to break it"
  decoys:
  - "A constraint is a comment"
  replies:
  - piece: "A constraint is a comment"
    note: "An AI trusts the app. Which step fails?"
- key: decision
  concept: db-constraints
  kind: check
  dimension: application
  prompt: "What happens to a bad write?"
  reference_answer: "it is rejected"
  difficulty: 2
  format: blanks
  text: "The answer is {{it is rejected}}."
  decoys:
  - "it lands"
  replies:
  - piece: "it lands"
    note: "An AI trusts the app. Which step fails?"
- key: new-case
  concept: db-constraints
  kind: check
  dimension: application
  format: numeric
  prompt: "A required field is empty. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Required means reject."
  difficulty: 2
- key: another-trace
  concept: db-constraints
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A clinic form forgets to check the owner. Who still rejects a pet with no owner?"
  reference_answer: "The database"
  difficulty: 2
  options:
  - text: "The database"
    correct: true
  - text: "Nobody"
    note: "An AI trusts the app. Which step fails?"
- key: another-measure
  concept: db-constraints
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A pet points at an owner that does not exist. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "The constraint rejects it."
  difficulty: 2
- key: another-repair
  concept: db-constraints
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A required field is empty. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Required means reject."
  difficulty: 2
- key: another-decision
  concept: db-constraints
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A required field is empty. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Required means reject."
  difficulty: 2
- key: another-new-case
  concept: db-constraints
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A required field is empty. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Required means reject."
  difficulty: 2
- key: count
  concept: db-constraints
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Does a bad foreign key land? 0 for no."
  reference_answer: "The constraint rejects it."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: db-constraints
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which write is rejected?"
  reference_answer: "The constraint is the refusal."
  difficulty: 2
  format: choice
  options:
  - text: "A pet with no owner"
    correct: true
  - text: "A pet with a real owner"
    note: "The constraint is the refusal."
- key: elsewhere
  concept: db-constraints
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A required field is empty. Does the write land? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "Required means reject."
  difficulty: 2
- key: first
  concept: db-constraints
  kind: end_check
  stage: apply
  dimension: application
  prompt: "An email must be unique. A second copy arrives. What happens?"
  reference_answer: "Unique means reject."
  difficulty: 2
  format: choice
  options:
  - text: "Rejected"
    correct: true
  - text: "Stored"
    note: "Unique means reject."
- key: sequence
  concept: db-constraints
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the rule
  - Put it on the table
  - Reject a write that breaks it
  reference_answer: Name the rule → Put it on the table → Reject a write that breaks it
  difficulty: 2
  stage: apply
---

## Constraints {#prediction}
<!-- locator: Constraints -->
<!-- concept: db-constraints -->
<!-- short -->

An AI says the app will check the rule. What does the database do if the app forgets?

### Try it
An AI says the app will check the rule. What does the database do if the app forgets?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-constraints -->
<!-- short -->

A constraint is a rule the database refuses to break. A bad write is rejected, even if the app forgot.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-constraints -->
<!-- short -->

**An AI trusts the app. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The database refuses. The app is not the check.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which write would a foreign-key constraint reject?

## Constraints {#read}
<!-- locator: Full text -->

**An AI says the app will check the rule. What does the database do if the app forgets?** A constraint is a rule the database refuses to break. A bad write is rejected, even if the app forgot.

1. Name the rule
2. Put it on the table
3. Reject a write that breaks it

**A pet points at an owner that does not exist. Does the write land? Answer 0 for no.** The constraint rejects it.

The database refuses. The app is not the check.

**What happens to a bad write?** it is rejected

### Compare the outcomes
The app forgot. The database did not. That is the constraint.

**Watch for this mistake.** An AI trusts the app. Which step fails?

**Think back.** Which write would a foreign-key constraint reject?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
