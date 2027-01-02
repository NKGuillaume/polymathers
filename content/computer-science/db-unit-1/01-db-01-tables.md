---
slug: db-01-tables
title: Tables and relations
objectives:
- What is a table?
- What links two tables?
concepts:
- db-tables
exercises:
- key: trace
  concept: db-tables
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name the kind of thing
  - One table for it
  - Link tables by a shared value
  reference_answer: Name the kind of thing → One table for it → Link tables by a shared value
  difficulty: 2
- key: measure
  concept: db-tables
  kind: check
  dimension: application
  format: numeric
  prompt: "Two kinds of thing in one table. How many tables should that be?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: db-tables
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A table is rows of one kind"
  difficulty: 2
  format: fix
  lines:
  - "A table is a spreadsheet"
  - "A table is rows of one kind"
  - The rule still needs a check
  wrong: 0
  fix: "A table is rows of one kind"
  decoys:
  - "A relation is a second copy"
  replies:
  - piece: "A relation is a second copy"
    note: "An AI calls it a spreadsheet. Which step fails?"
- key: decision
  concept: db-tables
  kind: check
  dimension: application
  prompt: "What links two tables?"
  reference_answer: "a shared value"
  difficulty: 2
  format: blanks
  text: "The answer is {{a shared value}}."
  decoys:
  - "the row color"
  replies:
  - piece: "the row color"
    note: "An AI calls it a spreadsheet. Which step fails?"
- key: new-case
  concept: db-tables
  kind: check
  dimension: application
  format: numeric
  prompt: "One kind of thing. How many tables?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-trace
  concept: db-tables
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A clinic stores pets and owners in one list. What should you split?"
  reference_answer: "Pets and owners"
  difficulty: 2
  options:
  - text: "Pets and owners"
    correct: true
  - text: "Nothing"
    note: "An AI calls it a spreadsheet. Which step fails?"
- key: another-measure
  concept: db-tables
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two kinds of thing in one table. How many tables should that be?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: db-tables
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One kind of thing. How many tables?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-decision
  concept: db-tables
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One kind of thing. How many tables?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-new-case
  concept: db-tables
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One kind of thing. How many tables?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: count
  concept: db-tables
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Tables for two kinds?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: db-tables
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is a relation?"
  reference_answer: "The link is the relation."
  difficulty: 2
  format: choice
  options:
  - text: "A shared value between two tables"
    correct: true
  - text: "A second copy of a table"
    note: "The link is the relation."
- key: elsewhere
  concept: db-tables
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One kind of thing. How many tables?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: first
  concept: db-tables
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Owners and pets share an owner id. What is that?"
  reference_answer: "The shared value is the link."
  difficulty: 2
  format: choice
  options:
  - text: "A relation"
    correct: true
  - text: "A spreadsheet"
    note: "The shared value is the link."
- key: sequence
  concept: db-tables
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name the kind of thing
  - One table for it
  - Link tables by a shared value
  reference_answer: Name the kind of thing → One table for it → Link tables by a shared value
  difficulty: 2
  stage: apply
---

## Tables and relations {#prediction}
<!-- locator: Tables and relations -->
<!-- concept: db-tables -->
<!-- short -->

An AI says a table is a spreadsheet. What makes two tables a relation?

### Try it
An AI says a table is a spreadsheet. What makes two tables a relation?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-tables -->
<!-- short -->

A table is rows of one kind of thing. A relation links two tables by a shared value.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-tables -->
<!-- short -->

**An AI calls it a spreadsheet. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Rows of one kind. A link is the relation.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would you split out of a table that holds two kinds of thing?

## Tables and relations {#read}
<!-- locator: Full text -->

**An AI says a table is a spreadsheet. What makes two tables a relation?** A table is rows of one kind of thing. A relation links two tables by a shared value.

1. Name the kind of thing
2. One table for it
3. Link tables by a shared value

**Two kinds of thing in one table. How many tables should that be?** One each.

Rows of one kind. A link is the relation.

**What links two tables?** a shared value

### Compare the outcomes
A spreadsheet has no kinds. A table is one kind, and a relation is the link.

**Watch for this mistake.** An AI calls it a spreadsheet. Which step fails?

**Think back.** What would you split out of a table that holds two kinds of thing?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
