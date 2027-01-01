---
slug: db-07-sql
title: SQL queries
objectives:
- What does a query name?
- Which rows come back?
concepts:
- db-sql
exercises:
- key: trace
  concept: db-sql
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the table
  - Name the filter
  - Name the columns
  reference_answer: Name the table → Name the filter → Name the columns
  difficulty: 2
- key: measure
  concept: db-sql
  kind: check
  dimension: application
  format: numeric
  prompt: "A filter matches 3 of 10 rows. How many come back?"
  answer: 3
  tolerance: 0
  reference_answer: "The filter decides."
  difficulty: 2
- key: repair
  concept: db-sql
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A query names table, filter, and columns"
  difficulty: 2
  format: fix
  lines:
  - "A query returns the table"
  - "A query names table, filter, and columns"
  - The rule still needs a check
  wrong: 0
  fix: "A query names table, filter, and columns"
  decoys:
  - "The filter is optional decoration"
  replies:
  - piece: "The filter is optional decoration"
    note: "An AI says a query returns the table. Which step fails?"
- key: decision
  concept: db-sql
  kind: check
  dimension: application
  prompt: "What decides the rows?"
  reference_answer: "the filter"
  difficulty: 2
  format: blanks
  text: "The answer is {{the filter}}."
  decoys:
  - "the table name"
  replies:
  - piece: "the table name"
    note: "An AI says a query returns the table. Which step fails?"
- key: new-case
  concept: db-sql
  kind: check
  dimension: application
  format: numeric
  prompt: "No filter, 10 rows. How many come back?"
  answer: 10
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-trace
  concept: db-sql
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A league wants players on one team. What does the filter name?"
  reference_answer: "The team"
  difficulty: 2
  options:
  - text: "The team"
    correct: true
  - text: "The table"
    note: "An AI says a query returns the table. Which step fails?"
- key: another-measure
  concept: db-sql
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A filter matches 3 of 10 rows. How many come back?"
  answer: 3
  tolerance: 0
  reference_answer: "The filter decides."
  difficulty: 2
- key: another-repair
  concept: db-sql
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. No filter, 10 rows. How many come back?"
  answer: 10
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-decision
  concept: db-sql
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. No filter, 10 rows. How many come back?"
  answer: 10
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: another-new-case
  concept: db-sql
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "No filter, 10 rows. How many come back?"
  answer: 10
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: count
  concept: db-sql
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Rows back from 3 of 10?"
  reference_answer: "The filter decides."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: db-sql
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which decides the rows?"
  reference_answer: "Columns pick fields, not rows."
  difficulty: 2
  format: choice
  options:
  - text: "The filter"
    correct: true
  - text: "The column list"
    note: "Columns pick fields, not rows."
- key: elsewhere
  concept: db-sql
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. No filter, 10 rows. How many come back?"
  answer: 10
  tolerance: 0
  reference_answer: "All of them."
  difficulty: 2
- key: first
  concept: db-sql
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You drop the filter. What comes back?"
  reference_answer: "No filter means all."
  difficulty: 2
  format: choice
  options:
  - text: "Every row"
    correct: true
  - text: "No rows"
    note: "No filter means all."
- key: sequence
  concept: db-sql
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the table
  - Name the filter
  - Name the columns
  reference_answer: Name the table → Name the filter → Name the columns
  difficulty: 2
  stage: apply
---

## SQL queries {#prediction}
<!-- locator: SQL queries -->
<!-- concept: db-sql -->
<!-- short -->

An AI says a query returns the table. What does it actually name?

### Try it
An AI says a query returns the table. What does it actually name?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-sql -->
<!-- short -->

A query names the table, the filter, and the columns. The filter decides the rows.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-sql -->
<!-- short -->

**An AI says a query returns the table. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Table, filter, columns. Not the whole table.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What changes if you drop the filter?

## SQL queries {#read}
<!-- locator: Full text -->

**An AI says a query returns the table. What does it actually name?** A query names the table, the filter, and the columns. The filter decides the rows.

1. Name the table
2. Name the filter
3. Name the columns

**A filter matches 3 of 10 rows. How many come back?** The filter decides.

Table, filter, columns. Not the whole table.

**What decides the rows?** the filter

### Compare the outcomes
The whole table was the wrong claim. The filter is the cut.

**Watch for this mistake.** An AI says a query returns the table. Which step fails?

**Think back.** What changes if you drop the filter?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
