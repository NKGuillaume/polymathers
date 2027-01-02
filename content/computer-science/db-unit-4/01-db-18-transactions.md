---
slug: db-18-transactions
title: Transactions
objectives:
- What does all or nothing mean?
- What is left after a stop?
concepts:
- db-txn
exercises:
- key: trace
  concept: db-txn
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start the transaction
  - Do the writes
  - Commit, or undo all
  reference_answer: Start the transaction → Do the writes → Commit, or undo all
  difficulty: 2
- key: measure
  concept: db-txn
  kind: check
  dimension: application
  format: numeric
  prompt: "Two writes, the second fails. How many remain?"
  answer: 0
  tolerance: 0
  reference_answer: "All or nothing."
  difficulty: 2
- key: repair
  concept: db-txn
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A stop leaves nothing"
  difficulty: 2
  format: fix
  lines:
  - "A stop keeps the first half"
  - "A stop leaves nothing"
  - The rule still needs a check
  wrong: 0
  fix: "A stop leaves nothing"
  decoys:
  - "A transaction is one write"
  replies:
  - piece: "A transaction is one write"
    note: "An AI keeps the first half. Which step fails?"
- key: decision
  concept: db-txn
  kind: check
  dimension: application
  prompt: "What does a failed transaction leave?"
  reference_answer: "nothing"
  difficulty: 2
  format: blanks
  text: "The answer is {{nothing}}."
  decoys:
  - "the first half"
  replies:
  - piece: "the first half"
    note: "An AI keeps the first half. Which step fails?"
- key: new-case
  concept: db-txn
  kind: check
  dimension: application
  format: numeric
  prompt: "Two writes, both succeed, then commit. How many remain?"
  answer: 2
  tolerance: 0
  reference_answer: "All."
  difficulty: 2
- key: another-trace
  concept: db-txn
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A ticket sale takes a seat and charges a card. The charge fails. What remains?"
  reference_answer: "Nothing"
  difficulty: 2
  options:
  - text: "Nothing"
    correct: true
  - text: "The seat taken"
    note: "An AI keeps the first half. Which step fails?"
- key: another-measure
  concept: db-txn
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two writes, the second fails. How many remain?"
  answer: 0
  tolerance: 0
  reference_answer: "All or nothing."
  difficulty: 2
- key: another-repair
  concept: db-txn
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two writes, both succeed, then commit. How many remain?"
  answer: 2
  tolerance: 0
  reference_answer: "All."
  difficulty: 2
- key: another-decision
  concept: db-txn
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two writes, both succeed, then commit. How many remain?"
  answer: 2
  tolerance: 0
  reference_answer: "All."
  difficulty: 2
- key: another-new-case
  concept: db-txn
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two writes, both succeed, then commit. How many remain?"
  answer: 2
  tolerance: 0
  reference_answer: "All."
  difficulty: 2
- key: count
  concept: db-txn
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Writes remaining after a failed second?"
  reference_answer: "All or nothing."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{0}}"
- key: reason
  concept: db-txn
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is all or nothing?"
  reference_answer: "Separate writes can half-finish."
  difficulty: 2
  format: choice
  options:
  - text: "A transaction"
    correct: true
  - text: "Two separate writes"
    note: "Separate writes can half-finish."
- key: elsewhere
  concept: db-txn
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two writes, both succeed, then commit. How many remain?"
  answer: 2
  tolerance: 0
  reference_answer: "All."
  difficulty: 2
- key: first
  concept: db-txn
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A transfer debits one account and the credit fails. What does the debit do?"
  reference_answer: "All or nothing."
  difficulty: 2
  format: choice
  options:
  - text: "It is undone"
    correct: true
  - text: "It stays"
    note: "All or nothing."
- key: sequence
  concept: db-txn
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start the transaction
  - Do the writes
  - Commit, or undo all
  reference_answer: Start the transaction → Do the writes → Commit, or undo all
  difficulty: 2
  stage: apply
---

## Transactions {#prediction}
<!-- locator: Transactions -->
<!-- concept: db-txn -->
<!-- short -->

An AI says a write that stops halfway keeps the first half. What does a transaction leave?

### Try it
An AI says a write that stops halfway keeps the first half. What does a transaction leave?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-txn -->
<!-- short -->

A transaction is all or nothing. A stop halfway leaves nothing.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-txn -->
<!-- short -->

**An AI keeps the first half. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Nothing. The first half is undone.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Two writes, the second fails. What remains?

## Transactions {#read}
<!-- locator: Full text -->

**An AI says a write that stops halfway keeps the first half. What does a transaction leave?** A transaction is all or nothing. A stop halfway leaves nothing.

1. Start the transaction
2. Do the writes
3. Commit, or undo all

**Two writes, the second fails. How many remain?** All or nothing.

Nothing. The first half is undone.

**What does a failed transaction leave?** nothing

### Compare the outcomes
Halfway was the wrong picture. A transaction undoes the first half.

**Watch for this mistake.** An AI keeps the first half. Which step fails?

**Think back.** Two writes, the second fails. What remains?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
