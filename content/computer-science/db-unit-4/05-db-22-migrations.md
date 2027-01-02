---
slug: db-22-migrations
title: Schema migrations
objectives:
- What changes?
- What must not be lost?
concepts:
- db-migrate
exercises:
- key: trace
  concept: db-migrate
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Change the shape
  - Move the rows
  - Check none were lost
  reference_answer: Change the shape → Move the rows → Check none were lost
  difficulty: 2
- key: measure
  concept: db-migrate
  kind: check
  dimension: application
  format: numeric
  prompt: "100 rows before a migration. How many after, if none are lost?"
  answer: 100
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: repair
  concept: db-migrate
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A migration keeps the rows"
  difficulty: 2
  format: fix
  lines:
  - "A schema change starts empty"
  - "A migration keeps the rows"
  - The rule still needs a check
  wrong: 0
  fix: "A migration keeps the rows"
  decoys:
  - "Dropping a column loses nothing"
  replies:
  - piece: "Dropping a column loses nothing"
    note: "An AI starts from empty. Which step fails?"
- key: decision
  concept: db-migrate
  kind: check
  dimension: application
  prompt: "What must survive?"
  reference_answer: "the rows"
  difficulty: 2
  format: blanks
  text: "The answer is {{the rows}}."
  decoys:
  - "nothing"
  replies:
  - piece: "nothing"
    note: "An AI starts from empty. Which step fails?"
- key: new-case
  concept: db-migrate
  kind: check
  dimension: application
  format: numeric
  prompt: "A migration drops a column. Is that data gone? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Dropped is gone."
  difficulty: 2
- key: another-trace
  concept: db-migrate
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A clinic adds a column for chip numbers. What must still be there after?"
  reference_answer: "Every pet row"
  difficulty: 2
  options:
  - text: "Every pet row"
    correct: true
  - text: "None"
    note: "An AI starts from empty. Which step fails?"
- key: another-measure
  concept: db-migrate
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 100 rows before a migration. How many after, if none are lost?"
  answer: 100
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-repair
  concept: db-migrate
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. A migration drops a column. Is that data gone? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Dropped is gone."
  difficulty: 2
- key: another-decision
  concept: db-migrate
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. A migration drops a column. Is that data gone? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Dropped is gone."
  difficulty: 2
- key: another-new-case
  concept: db-migrate
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "A migration drops a column. Is that data gone? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Dropped is gone."
  difficulty: 2
- key: count
  concept: db-migrate
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows after, if none lost?"
  reference_answer: "All of them."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{100}}"
- key: reason
  concept: db-migrate
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which loses data?"
  reference_answer: "Dropped is gone."
  difficulty: 2
  format: choice
  options:
  - text: "Dropping a column"
    correct: true
  - text: "Adding a column"
    note: "Dropped is gone."
- key: elsewhere
  concept: db-migrate
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. A migration drops a column. Is that data gone? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Dropped is gone."
  difficulty: 2
- key: first
  concept: db-migrate
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You rename a column and forget to copy the values. What is in the new column?"
  reference_answer: "The copy was the migration."
  difficulty: 2
  format: choice
  options:
  - text: "Nothing"
    correct: true
  - text: "The old values"
    note: "The copy was the migration."
- key: sequence
  concept: db-migrate
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Change the shape
  - Move the rows
  - Check none were lost
  reference_answer: Change the shape → Move the rows → Check none were lost
  difficulty: 2
  stage: apply
---

## Schema migrations {#prediction}
<!-- locator: Schema migrations -->
<!-- concept: db-migrate -->
<!-- short -->

An AI says a schema change is a new empty table. What has to survive?

### Try it
An AI says a schema change is a new empty table. What has to survive?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-migrate -->
<!-- short -->

A migration changes the shape of the tables without losing the rows. The rows are the part that must survive.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-migrate -->
<!-- short -->

**An AI starts from empty. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Shape changes. Rows stay.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would a migration that drops a column lose?

## Schema migrations {#read}
<!-- locator: Full text -->

**An AI says a schema change is a new empty table. What has to survive?** A migration changes the shape of the tables without losing the rows. The rows are the part that must survive.

1. Change the shape
2. Move the rows
3. Check none were lost

**100 rows before a migration. How many after, if none are lost?** All of them.

Shape changes. Rows stay.

**What must survive?** the rows

### Compare the outcomes
Empty was the wrong start. A migration keeps the rows and changes the shape.

**Watch for this mistake.** An AI starts from empty. Which step fails?

**Think back.** What would a migration that drops a column lose?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
