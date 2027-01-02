---
slug: db-06-nosql
title: NoSQL
objectives:
- What do you give up?
- What do you get?
concepts:
- db-nosql
exercises:
- key: trace
  concept: db-nosql
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Store a document
  - Read it whole
  - Give up the join
  reference_answer: Store a document → Read it whole → Give up the join
  difficulty: 2
- key: measure
  concept: db-nosql
  kind: check
  dimension: application
  format: numeric
  prompt: "A document holds a pet and its owner. How many reads to get both?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: repair
  concept: db-nosql
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "NoSQL gives up joins"
  difficulty: 2
  format: fix
  lines:
  - "NoSQL is faster SQL"
  - "NoSQL gives up joins"
  - The rule still needs a check
  wrong: 0
  fix: "NoSQL gives up joins"
  decoys:
  - "NoSQL has tables"
  replies:
  - piece: "NoSQL has tables"
    note: "An AI says it is faster SQL. Which step fails?"
- key: decision
  concept: db-nosql
  kind: check
  dimension: application
  prompt: "What does NoSQL give up?"
  reference_answer: "joins"
  difficulty: 2
  format: blanks
  text: "The answer is {{joins}}."
  decoys:
  - "reads"
  replies:
  - piece: "reads"
    note: "An AI says it is faster SQL. Which step fails?"
- key: new-case
  concept: db-nosql
  kind: check
  dimension: application
  format: numeric
  prompt: "Two related documents. How many reads to get both?"
  answer: 2
  tolerance: 0
  reference_answer: "No join."
  difficulty: 2
- key: another-trace
  concept: db-nosql
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A clinic stores each visit as a document with the pet inside. What is hard?"
  reference_answer: "A question across pets"
  difficulty: 2
  options:
  - text: "A question across pets"
    correct: true
  - text: "Reading one visit"
    note: "An AI says it is faster SQL. Which step fails?"
- key: another-measure
  concept: db-nosql
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. A document holds a pet and its owner. How many reads to get both?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-repair
  concept: db-nosql
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two related documents. How many reads to get both?"
  answer: 2
  tolerance: 0
  reference_answer: "No join."
  difficulty: 2
- key: another-decision
  concept: db-nosql
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two related documents. How many reads to get both?"
  answer: 2
  tolerance: 0
  reference_answer: "No join."
  difficulty: 2
- key: another-new-case
  concept: db-nosql
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two related documents. How many reads to get both?"
  answer: 2
  tolerance: 0
  reference_answer: "No join."
  difficulty: 2
- key: count
  concept: db-nosql
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Reads for a pet and owner in one document?"
  reference_answer: "One."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: db-nosql
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is given up?"
  reference_answer: "No join across documents."
  difficulty: 2
  format: choice
  options:
  - text: "Joins"
    correct: true
  - text: "One-place reads"
    note: "No join across documents."
- key: elsewhere
  concept: db-nosql
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two related documents. How many reads to get both?"
  answer: 2
  tolerance: 0
  reference_answer: "No join."
  difficulty: 2
- key: first
  concept: db-nosql
  kind: end_check
  stage: apply
  dimension: application
  prompt: "You want every pet for one owner and each pet is its own document. How do you get them?"
  reference_answer: "No join."
  difficulty: 2
  format: choice
  options:
  - text: "One read each"
    correct: true
  - text: "One join"
    note: "No join."
- key: sequence
  concept: db-nosql
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Store a document
  - Read it whole
  - Give up the join
  reference_answer: Store a document → Read it whole → Give up the join
  difficulty: 2
  stage: apply
---

## NoSQL {#prediction}
<!-- locator: NoSQL -->
<!-- concept: db-nosql -->
<!-- short -->

An AI says NoSQL is a faster SQL. What does it give up?

### Try it
An AI says NoSQL is a faster SQL. What does it give up?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-nosql -->
<!-- short -->

NoSQL stores documents or keys instead of tables, and gives up joins. You get one-place reads.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-nosql -->
<!-- short -->

**An AI says it is faster SQL. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Joins. You get a document you can read whole.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which question becomes hard without a join?

## NoSQL {#read}
<!-- locator: Full text -->

**An AI says NoSQL is a faster SQL. What does it give up?** NoSQL stores documents or keys instead of tables, and gives up joins. You get one-place reads.

1. Store a document
2. Read it whole
3. Give up the join

**A document holds a pet and its owner. How many reads to get both?** One.

Joins. You get a document you can read whole.

**What does NoSQL give up?** joins

### Compare the outcomes
Faster SQL kept the joins. NoSQL traded them for one-place reads.

**Watch for this mistake.** An AI says it is faster SQL. Which step fails?

**Think back.** Which question becomes hard without a join?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
