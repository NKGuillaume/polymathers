---
slug: db-14-btrees
title: B-trees
objectives:
- How does a lookup walk?
- Why pages?
concepts:
- db-btree
exercises:
- key: trace
  concept: db-btree
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Start at the top page
  - Pick the child that holds the key
  - Land on the leaf
  reference_answer: Start at the top page → Pick the child that holds the key → Land on the leaf
  difficulty: 2
- key: measure
  concept: db-btree
  kind: check
  dimension: application
  format: numeric
  prompt: "Three levels. How many pages do you read?"
  answer: 3
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: repair
  concept: db-btree
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "A B-tree is a short walk"
  difficulty: 2
  format: fix
  lines:
  - "An index is a flat scan"
  - "A B-tree is a short walk"
  - The rule still needs a check
  wrong: 0
  fix: "A B-tree is a short walk"
  decoys:
  - "You read every page"
  replies:
  - piece: "You read every page"
    note: "An AI scans the index. Which step fails?"
- key: decision
  concept: db-btree
  kind: check
  dimension: application
  prompt: "What is a lookup?"
  reference_answer: "a short walk"
  difficulty: 2
  format: blanks
  text: "The answer is {{a short walk}}."
  decoys:
  - "a scan"
  replies:
  - piece: "a scan"
    note: "An AI scans the index. Which step fails?"
- key: new-case
  concept: db-btree
  kind: check
  dimension: application
  format: numeric
  prompt: "Two levels. Pages read?"
  answer: 2
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: another-trace
  concept: db-btree
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A shop's title index is a B-tree. What does a lookup read?"
  reference_answer: "A few pages"
  difficulty: 2
  options:
  - text: "A few pages"
    correct: true
  - text: "Every title"
    note: "An AI scans the index. Which step fails?"
- key: another-measure
  concept: db-btree
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three levels. How many pages do you read?"
  answer: 3
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: another-repair
  concept: db-btree
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Two levels. Pages read?"
  answer: 2
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: another-decision
  concept: db-btree
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Two levels. Pages read?"
  answer: 2
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: another-new-case
  concept: db-btree
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Two levels. Pages read?"
  answer: 2
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: count
  concept: db-btree
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Pages read in three levels?"
  reference_answer: "One per level."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: db-btree
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is a B-tree lookup?"
  reference_answer: "Pages let you skip."
  difficulty: 2
  format: choice
  options:
  - text: "A short walk down pages"
    correct: true
  - text: "A scan of every key"
    note: "Pages let you skip."
- key: elsewhere
  concept: db-btree
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Two levels. Pages read?"
  answer: 2
  tolerance: 0
  reference_answer: "One per level."
  difficulty: 2
- key: first
  concept: db-btree
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The top page says your key is in the right half. What do you skip?"
  reference_answer: "The page is the split."
  difficulty: 2
  format: choice
  options:
  - text: "The left half"
    correct: true
  - text: "Nothing"
    note: "The page is the split."
- key: sequence
  concept: db-btree
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Start at the top page
  - Pick the child that holds the key
  - Land on the leaf
  reference_answer: Start at the top page → Pick the child that holds the key → Land on the leaf
  difficulty: 2
  stage: apply
---

## B-trees {#prediction}
<!-- locator: B-trees -->
<!-- concept: db-btree -->
<!-- short -->

An AI says an index is a flat list you scan. How does a B-tree look up?

### Try it
An AI says an index is a flat list you scan. How does a B-tree look up?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: db-btree -->
<!-- short -->

A B-tree keeps an index in sorted pages so a lookup is a short walk, not a scan.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: db-btree -->
<!-- short -->

**An AI scans the index. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A short walk down pages. Not a scan.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What does a page let you skip?

## B-trees {#read}
<!-- locator: Full text -->

**An AI says an index is a flat list you scan. How does a B-tree look up?** A B-tree keeps an index in sorted pages so a lookup is a short walk, not a scan.

1. Start at the top page
2. Pick the child that holds the key
3. Land on the leaf

**Three levels. How many pages do you read?** One per level.

A short walk down pages. Not a scan.

**What is a lookup?** a short walk

### Compare the outcomes
A scan would read everything. The walk reads a page per level.

**Watch for this mistake.** An AI scans the index. Which step fails?

**Think back.** What does a page let you skip?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
