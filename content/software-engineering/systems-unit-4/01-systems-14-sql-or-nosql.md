---
slug: systems-14-sql-or-nosql
title: SQL or NoSQL
objectives:
- Deleting a club must remove its memberships in one transaction. What should guide storage choice?
- Which operation favors built-in joins?
concepts:
- sql-or-nosql
exercises:
- key: trace
  concept: sql-or-nosql
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. List reads by short code.
  items:
  - List reads by short code
  - Check whether links are independent
  - Test direct key lookup
  reference_answer: List reads by short code → Check whether links are independent → Test direct key lookup
  difficulty: 2
- key: measure
  concept: sql-or-nosql
  kind: check
  dimension: application
  format: numeric
  prompt: Three groups each have 20 memberships. How many rows in a table with one per membership?
  answer: 60
  tolerance: 0
  reference_answer: Count relationships even if a person belongs to multiple groups.
  difficulty: 2
- key: repair
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Equal volumes can hide very different access needs.
  difficulty: 2
  format: fix
  lines:
  - Relational databases model relationships with tables, constraints and joins
  - Evaluate the specific product’s transaction guarantees against the required operations
  - Choose a store from total record count alone
  wrong: 2
  fix: List the queries and atomic updates it must support
  decoys:
  - Select by the length of the longest record
  replies:
  - piece: Select by the length of the longest record
    note: Equal volumes can hide very different access needs. Record length alone tells you nothing about
      multi-record guarantees. Check the operations that must succeed together.
- key: decision
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: Which operation favors built-in joins?
  reference_answer: A join combines related rows across tables.
  difficulty: 2
  format: blanks
  text: My decision is {{Combine owners and links on owner ID}}.
  decoys:
  - Fetch one value by its exact key
  replies:
  - piece: Fetch one value by its exact key
    note: A join combines related rows across tables.
- key: new-case
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: A product has six variants in each of five regions. How many entries for one key per variant
    and region pair?
  reference_answer: Every pair needs its own entry.
  difficulty: 2
  format: numeric
  answer: 30
  tolerance: 0
- key: another-trace
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: Deleting a club must remove its memberships in one transaction. What should guide storage choice?
  reference_answer: Related records must stay consistent through failures.
  difficulty: 2
  format: choice
  options:
  - text: The widest column name
    note: Related records must stay consistent through failures.
  - text: Required relationships and atomic changes
    correct: true
  case_of: trace
- key: another-measure
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: Seven owners each have four links. How many link rows store one per link?
  reference_answer: Seven groups of four.
  difficulty: 2
  format: numeric
  answer: 28
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: sql-or-nosql
  prompt: A transfer must update two balances and insert one ledger row as one atomic operation. How many
    row changes must succeed together?
  answer: 3
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Both balances and the audit record belong to the transaction.
- key: another-decision
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: Three groups each have 20 memberships. How many rows in a table with one per membership?
  reference_answer: Count relationships even if a person belongs to multiple groups.
  difficulty: 2
  format: numeric
  answer: 60
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: sql-or-nosql
  kind: check
  dimension: application
  prompt: A directory lists eight buildings with six rooms each. How many distinct building and room keys
    are needed if room numbers repeat across buildings?
  reference_answer: Identify rooms using both fields.
  difficulty: 3
  format: numeric
  answer: 48
  tolerance: 0
  case_of: new-case
- key: count
  concept: sql-or-nosql
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Seven owners each have four links. How many link rows store one per link?
  reference_answer: Seven groups of four.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{28}}
- key: reason
  concept: sql-or-nosql
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which operation favors built-in joins?
  reference_answer: A join combines related rows across tables.
  difficulty: 3
  format: choice
  options:
  - text: Combine owners and links on owner ID
    correct: true
  - text: Fetch one value by its exact key
    note: A join combines related rows across tables.
- key: elsewhere
  concept: sql-or-nosql
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A directory lists eight buildings with six rooms each. How many distinct building and room keys
    are needed if room numbers repeat across buildings?
  reference_answer: Identify rooms using both fields.
  difficulty: 3
  format: numeric
  answer: 48
  tolerance: 0
- key: first
  concept: sql-or-nosql
  kind: end_check
  stage: apply
  dimension: application
  prompt: Deleting a club must remove its memberships in one transaction. What should guide storage choice?
  reference_answer: Related records must stay consistent through failures.
  difficulty: 2
  format: choice
  options:
  - text: The widest column name
    note: Related records must stay consistent through failures.
  - text: Required relationships and atomic changes
    correct: true
- key: sequence
  concept: sql-or-nosql
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List reads by short code
  - Check whether links are independent
  - Test direct key lookup
  reference_answer: List reads by short code → Check whether links are independent → Test direct key lookup
  difficulty: 2
  stage: apply
---

## SQL or NoSQL {#prediction}
<!-- locator: SQL or NoSQL -->
<!-- concept: sql-or-nosql -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: sql-or-nosql -->
<!-- short -->

Relational databases model relationships with tables, constraints and joins. A key-value store fits direct reads of independent items by key. Evaluate the specific product’s transaction guarantees against the required operations.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: sql-or-nosql -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
List the queries and atomic updates it must support. Equal volumes can hide very different access needs.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What product guarantee would you verify before moving a transfer between stores?

## SQL or NoSQL {#read}
<!-- locator: Full text -->

**Deleting a club must remove its memberships in one transaction. What should guide storage choice?** Related records must stay consistent through failures.

Relational databases model relationships with tables, constraints and joins. A key-value store fits direct reads of independent items by key. Evaluate the specific product’s transaction guarantees against the required operations.

1. List reads by short code
2. Check whether links are independent
3. Test direct key lookup

**Three groups each have 20 memberships. How many rows in a table with one per membership?** Count relationships even if a person belongs to multiple groups.

List the queries and atomic updates it must support. Equal volumes can hide very different access needs.

**Which operation favors built-in joins?** A join combines related rows across tables.

### Compare the outcomes
The same million records can require different operations. Change the request before choosing storage.

1. By ID → One key → Direct lookup
2. By author → Many records → Index author
3. Transfer → Two balances → Atomic change

**Watch for this mistake.** Record length alone tells you nothing about multi-record guarantees. Check the operations that must succeed together.

**Think back.** What product guarantee would you verify before moving a transfer between stores?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
