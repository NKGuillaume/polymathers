---
slug: db-02-keys
title: Primary and foreign keys
objectives:
- What identifies a row?
- What points at one?
concepts:
- db-keys
exercises:
- key: trace
  concept: db-keys
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Pick a value that cannot repeat
  - That is the primary key
  - Point at it with a foreign key
  reference_answer: Pick a value that cannot repeat → That is the primary key → Point at it with a foreign key
  difficulty: 2
- key: measure
  concept: db-keys
  kind: check
  dimension: application
  format: numeric
  prompt: "Two pets named Max. How many primary keys?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: repair
  concept: db-keys
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A primary key identifies a row"
  difficulty: 2
  format: fix
  lines:
  - "A name identifies a row"
  - "A primary key identifies a row"
  - The rule still needs a check
  wrong: 0
  fix: "A primary key identifies a row"
  decoys:
  - "A foreign key is the name"
  replies:
  - piece: "A foreign key is the name"
    note: "An AI uses the name as the key. Which step fails?"
- key: decision
  concept: db-keys
  kind: check
  dimension: application
  prompt: "What points at a row?"
  reference_answer: "a foreign key"
  difficulty: 2
  format: blanks
  text: "The answer is {{a foreign key}}."
  decoys:
  - "a name"
  replies:
  - piece: "a name"
    note: "An AI uses the name as the key. Which step fails?"
- key: new-case
  concept: db-keys
  kind: check
  dimension: application
  format: numeric
  prompt: "One owner, three pets. How many foreign keys point at the owner?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-trace
  concept: db-keys
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A clinic has two pets named Max. What tells them apart?"
  reference_answer: "The primary key"
  difficulty: 2
  options:
  - text: "The primary key"
    correct: true
  - text: "The name"
    note: "An AI uses the name as the key. Which step fails?"
- key: another-measure
  concept: db-keys
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two pets named Max. How many primary keys?"
  answer: 2
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-repair
  concept: db-keys
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One owner, three pets. How many foreign keys point at the owner?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-decision
  concept: db-keys
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One owner, three pets. How many foreign keys point at the owner?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: another-new-case
  concept: db-keys
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One owner, three pets. How many foreign keys point at the owner?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: count
  concept: db-keys
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Primary keys for two pets named Max?"
  reference_answer: "One each."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: db-keys
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which can repeat?"
  reference_answer: "A key cannot repeat."
  difficulty: 2
  format: choice
  options:
  - text: "A name"
    correct: true
  - text: "A primary key"
    note: "A key cannot repeat."
- key: elsewhere
  concept: db-keys
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One owner, three pets. How many foreign keys point at the owner?"
  answer: 3
  tolerance: 0
  reference_answer: "One each."
  difficulty: 2
- key: first
  concept: db-keys
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Three pets, one owner. What do the pets hold?"
  reference_answer: "The foreign key points."
  difficulty: 2
  format: choice
  options:
  - text: "A foreign key to the owner"
    correct: true
  - text: "The owner's name only"
    note: "The foreign key points."
- key: sequence
  concept: db-keys
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Pick a value that cannot repeat
  - That is the primary key
  - Point at it with a foreign key
  reference_answer: Pick a value that cannot repeat → That is the primary key → Point at it with a foreign key
  difficulty: 2
  stage: apply
---

## Primary and foreign keys {#prediction}
<!-- locator: Primary and foreign keys -->
<!-- concept: db-keys -->
<!-- short -->

An AI says a name identifies a row. What does, when two rows share a name?

### Try it
An AI says a name identifies a row. What does, when two rows share a name?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-keys -->
<!-- short -->

A primary key identifies a row. A foreign key points at one. A name can repeat. A key cannot.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-keys -->
<!-- short -->

**An AI uses the name as the key. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A key, not a name. Names repeat.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which key lives in the other table?

## Primary and foreign keys {#read}
<!-- locator: Full text -->

**An AI says a name identifies a row. What does, when two rows share a name?** A primary key identifies a row. A foreign key points at one. A name can repeat. A key cannot.

1. Pick a value that cannot repeat
2. That is the primary key
3. Point at it with a foreign key

**Two pets named Max. How many primary keys?** One each.

A key, not a name. Names repeat.

**What points at a row?** a foreign key

### Compare the outcomes
The name repeated. The key did not. That is why the key identifies the row.

**Watch for this mistake.** An AI uses the name as the key. Which step fails?

**Think back.** Which key lives in the other table?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
